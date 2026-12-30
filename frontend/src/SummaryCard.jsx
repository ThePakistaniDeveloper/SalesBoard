// One summary box: a small title and a big number
function SummaryCard({ title, value }) {
  return (
    <div className="rounded-xl border-l-4 border-blue-600 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium uppercase text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-slate-800">{value}</p>
    </div>
  )
}

export default SummaryCard