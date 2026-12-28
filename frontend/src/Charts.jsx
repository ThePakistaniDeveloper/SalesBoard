import {
  Bar, BarChart, CartesianGrid, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

// A white box with a title around each chart
function ChartCard({ title, height = 300, children }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 font-semibold text-slate-700">{title}</h2>
      {/* makes the chart resize with the box */}
      <ResponsiveContainer width="100%" height={height}>
        {children}
      </ResponsiveContainer>
    </div>
  )
}

// A simple vertical bar chart
function SimpleBar({ title, data }) {
  return (
    <ChartCard title={title}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis width={80} />
        <Tooltip />
        <Bar dataKey="value" fill="#2563eb" />
      </BarChart>
    </ChartCard>
  )
}

function Charts({ charts }) {
  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <SimpleBar title="Sales by Region" data={charts.region} />
      <SimpleBar title="Sales by Category" data={charts.category} />

      {/* Horizontal bars, so the long sub-category names fit */}
      <ChartCard title="Profit by Sub-Category" height={450}>
        <BarChart data={charts.sub_category} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" width={100} interval={0} />
          <Tooltip />
          <Bar dataKey="value" fill="#059669" />
        </BarChart>
      </ChartCard>

      {/* A line shows the trend over time */}
      <ChartCard title="Monthly Sales" height={450}>
        <LineChart data={charts.monthly}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis width={80} />
          <Tooltip />
          <Line dataKey="value" stroke="#2563eb" dot={false} />
        </LineChart>
      </ChartCard>
    </div>
  )
}

export default Charts