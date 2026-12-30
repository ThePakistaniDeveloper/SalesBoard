import { useState } from 'react'

function DataTable({ records }) {
  const [page, setPage] = useState(0) // current page, starting at 0
  const size = 10                     // rows per page
  const pages = Math.ceil(records.length / size)
  const columns = Object.keys(records[0])
  const visible = records.slice(page * size, (page + 1) * size)
  const button = 'rounded-lg border px-3 py-1 hover:bg-slate-100 disabled:opacity-40'

  return (
    <div className="mt-4 rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-3 font-semibold text-slate-700">Uploaded Records</h2>
      {/* scrolls sideways, as there are many columns */}
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-800 text-white">
            <tr>
              {columns.map((col) => <th key={col} className="p-2">{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {visible.map((row, i) => (
              <tr key={i} className="border-b even:bg-slate-50 hover:bg-blue-50">
                {columns.map((col) => <td key={col} className="p-2">{row[col]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Page controls */}
      <div className="mt-3 flex items-center gap-3 text-sm">
        <button className={button} disabled={page === 0}
          onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page + 1} of {pages}</span>
        <button className={button} disabled={page >= pages - 1}
          onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  )
}

export default DataTable