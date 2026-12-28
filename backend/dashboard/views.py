import io
import json

import pandas as pd
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

# The CSV must have these columns
REQUIRED_COLUMNS = [
    "Order ID", "Order Date", "Region", "Segment",
    "Category", "Sub-Category", "Sales", "Profit",
]

# Columns the user can filter by
FILTER_COLUMNS = ["Region", "Category", "Segment"]


# Quick check that the server is running
def health(request):
    return JsonResponse({"status": "SalesBoard backend is running"})


# Send an error message back to the frontend
def error(message):
    return JsonResponse({"error": message}, status=400)


# Read the CSV, trying UTF-8 first and then Windows "ANSI"
def read_csv(file):
    raw = file.read()
    try:
        return pd.read_csv(io.BytesIO(raw), encoding="utf-8")
    except UnicodeDecodeError:
        return pd.read_csv(io.BytesIO(raw), encoding="cp1252")


# Turn the order date text into real dates
def parse_dates(column):
    text = column.astype(str)
    # If any first number is above 12, the day comes first
    first = pd.to_numeric(text.str.extract(r"^(\d{1,2})[/-]")[0], errors="coerce")
    return pd.to_datetime(text, format="mixed",
                          dayfirst=bool((first > 12).any()), errors="coerce")


# Add up one column for each group, e.g. Sales for each Region
def group_sum(df, by, value):
    totals = df.groupby(by)[value].sum().round(2).sort_values(ascending=False)
    return [{"name": str(k), "value": float(v)} for k, v in totals.items()]


@csrf_exempt
@require_POST
def upload(request):
    # 1. Check and read the file
    file = request.FILES.get("file")
    if not file or not file.name.lower().endswith(".csv"):
        return error("Please choose a CSV file.")

    try:
        df = read_csv(file)
    except Exception as e:
        return error(f"Could not read this CSV file: {e}")

    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]
    if missing:
        return error("Missing columns: " + ", ".join(missing))

    # 2. Clean the numbers and dates
    for col in ["Sales", "Profit"]:
        df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)
    dates = parse_dates(df["Order Date"])

    # 3. Dropdown choices, taken from the whole file before filtering
    options = {col: sorted(df[col].dropna().astype(str).unique().tolist())
               for col in FILTER_COLUMNS}

    # 4. Apply the chosen filters: keep only the matching rows
    keep = pd.Series(True, index=df.index)
    for col in FILTER_COLUMNS:
        choice = request.POST.get(col)
        if choice:
            keep &= df[col].astype(str) == choice

    start = pd.to_datetime(request.POST.get("start"), errors="coerce")
    end = pd.to_datetime(request.POST.get("end"), errors="coerce")
    if pd.notna(start):
        keep &= dates >= start
    if pd.notna(end):
        keep &= dates < end + pd.Timedelta(days=1)  # include the end date

    df = df[keep]
    dates = dates[keep]

    # 5. Totals for the summary cards
    summary = {
        "total_sales": round(float(df["Sales"].sum()), 2),
        "total_profit": round(float(df["Profit"].sum()), 2),
        "total_orders": int(df["Order ID"].nunique()),
    }

    # 6. Data for the four charts
    monthly = df.groupby(dates.dt.strftime("%Y-%m"))["Sales"].sum().round(2)
    charts = {
        "region": group_sum(df, "Region", "Sales"),
        "category": group_sum(df, "Category", "Sales"),
        "sub_category": group_sum(df, "Sub-Category", "Profit"),
        "monthly": [{"name": str(k), "value": float(v)} for k, v in monthly.items()],
    }

    # 7. Rows for the table (blanks become null)
    records = json.loads(df.to_json(orient="records"))

    return JsonResponse({"rows": len(df), "options": options, "summary": summary,
                         "charts": charts, "records": records})