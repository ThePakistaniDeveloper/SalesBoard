import { useState } from 'react'

function DataTable({ records }) {
  const [page, setPage] = useState(0)
  const size = 10
  const pages = Math.ceil(records.length / size)
  const columns = Object.keys(records[0])
  const visible = records.slice(page * size, (page + 1) * size)

  return (
    <div className="mt-4 rounded-lg bg-white p-4 shadow">
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead>
            <tr className="border-b">
              {columns.map((col) => <th key={col} className="p-2">{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {visible.map((row, i) => (
              <tr key={i} className="border-b">
                {columns.map((col) => <td key={col} className="p-2">{row[col]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button className="rounded border px-3 py-1 disabled:opacity-40"
          disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page + 1} of {pages}</span>
        <button className="rounded border px-3 py-1 disabled:opacity-40"
          disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  )
}

export default DataTable