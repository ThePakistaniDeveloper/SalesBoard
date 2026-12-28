import { useState } from 'react'
import Charts from './Charts'
import DataTable from './DataTable'
import Filters from './Filters'
import SummaryCard from './SummaryCard'

function App() {
  const [message, setMessage] = useState('Choose a CSV file to begin.')
  const [file, setFile] = useState(null)       // kept so we can filter it again
  const [data, setData] = useState(null)       // latest reply from Django
  const [options, setOptions] = useState(null) // dropdown choices
  const [busy, setBusy] = useState(false)      // true while waiting

  // Send the file and the chosen filters to Django
  async function send(csv, filters = {}) {
    const form = new FormData()
    form.append('file', csv)
    Object.entries(filters).forEach(([key, value]) => form.append(key, value))

    setBusy(true)
    setData(null) // clear old results (also puts the table back on page 1)
    setMessage('Loading...')

    try {
      const res = await fetch('http://127.0.0.1:8000/api/upload/', {
        method: 'POST',
        body: form,
      })
      const reply = await res.json()
      if (res.ok) {
        setData(reply)
        setOptions(reply.options)
        setMessage(reply.rows ? `Showing ${reply.rows} rows.` : 'No rows match these filters.')
      } else {
        setMessage(reply.error)
      }
    } catch {
      setMessage('Request failed. Is the backend running?')
    }
    setBusy(false)
  }

  // Runs when a new CSV is chosen
  function handleFile(e) {
    const csv = e.target.files[0]
    if (!csv) return
    setFile(csv)
    setOptions(null) // reset the filters for the new file
    send(csv)
  }

  // Format numbers with commas
  const num = (n) => n.toLocaleString('en-US')

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-slate-800">SalesBoard</h1>

      {/* Upload box */}
      <div className="mt-4 rounded-lg bg-white p-4 shadow">
        <input type="file" accept=".csv" onChange={handleFile} />
        <p className="mt-3 text-slate-600">{message}</p>
      </div>

      {/* Filters appear after a successful upload */}
      {options && (
        <Filters options={options} busy={busy} onApply={(f) => send(file, f)} />
      )}

      {/* Cards, charts and table, only when there are matching rows */}
      {data && data.rows > 0 && (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <SummaryCard title="Total Sales" value={'$' + num(data.summary.total_sales)} />
            <SummaryCard title="Total Profit" value={'$' + num(data.summary.total_profit)} />
            <SummaryCard title="Total Orders" value={num(data.summary.total_orders)} />
          </div>
          <Charts charts={data.charts} />
          <DataTable records={data.records} />
        </>
      )}
    </div>
  )
}

export default App