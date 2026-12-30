# SalesBoard

Sales insights from a CSV file.

**Live site:**   https://tinyurl.com/SalesBoard-by-Safeer
                for (https://salesboard.onrender.com)
                
![SalesBoard dashboard](Screenshot2.png)
![SalesBoard dashboard](Screenshot.png)

## Features
- Upload a sales CSV, or try the sample data
- Total Sales, Profit and Orders
- Charts: sales by region and category, profit by sub-category, monthly sales
- Filter by region, category, segment and date
- Paginated table of records

## Built with
React, Tailwind CSS, Recharts, Django, Pandas. Hosted on Render.

## Required CSV columns
Order ID, Order Date, Region, Segment, Category, Sub-Category, Sales, Profit

## Run locally

Backend:

    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    python manage.py runserver

Frontend, in a second terminal:

    cd frontend
    npm install
    npm run dev

Then open http://localhost:5173

## Note
The live backend runs on a free plan, so the first request may take about a minute.
