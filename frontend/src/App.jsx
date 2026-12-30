import { useRef, useState } from 'react'
import Charts from './Charts'
import DataTable from './DataTable'
import Filters from './Filters'
import { money } from './format'
import SummaryCard from './SummaryCard'
import Welcome from './Welcome'
import Features from './Features'

// Backend address: taken from the host settings when deployed, else local
const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [message, setMessage] = useState('Please choose a CSV file to begin.')
  const [file, setFile] = useState(null)       // kept so we can filter it again
  const [data, setData] = useState(null)       // latest reply from Django
  const [options, setOptions] = useState(null) // dropdown choices
  const [busy, setBusy] = useState(false)      // true while waiting
  const fileInput = useRef(null) // lets us reach the file box

  // Send the file and the chosen filters to Django
  async function send(csv, filters = {}) {
    const form = new FormData()
    form.append('file', csv)
    Object.entries(filters).forEach(([key, value]) => form.append(key, value))

    setBusy(true)
    setData(null) // clear old results (also puts the table back on page 1)
    setMessage('Loading...')

    try {
      const res = await fetch(`${API}/api/upload/`, {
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

    // Fetch the demo CSV and treat it like a chosen file
  async function loadSample() {
    try {
      const res = await fetch('/sample.csv')
      if (!res.ok) throw new Error()
      const csv = new File([await res.blob()], 'sample.csv', { type: 'text/csv' })
      setFile(csv)
      setOptions(null) // reset the filters
      send(csv)
    } catch {
      setMessage('Could not load the sample data.')
    }
  }

    // Unload the CSV and return to the starting screen
  function clearAll() {
    setFile(null)
    setData(null)      // removes cards, charts and table
    setOptions(null)   // removes the filters
    setMessage('Please choose a CSV file to begin.')
    fileInput.current.value = '' // empties the file box
  }

  // Format numbers with commas
  const num = (n) => n.toLocaleString('en-US')

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="bg-slate-800 px-8 py-5 text-white">
        <h1 className="text-2xl font-bold">SalesBoard</h1>
        <p className="text-sm text-slate-300">Sales insights from your CSV</p>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-8">
        {/* Start screen, hidden once a file is chosen */}
        {!file && <Welcome />}

        {/* Extra welcome content, hidden once a file is chosen */}
        {!file && <Features />}

                {/* Upload box */}
        <div id="upload" className="rounded-xl bg-white p-6 text-center shadow-sm">
          {/* Both choices in one row; they wrap on small screens */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <input ref={fileInput} type="file" accept=".csv" onChange={handleFile}
              className="text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white" />

             {/* Loads the demo sample data, no file needed */}
            {!file && (
              <>
                <span className="text-slate-400">or</span>
                <button onClick={loadSample}
                  className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
                  Try sample data
                </button>
              </>
            )}

            {/* After a file is loaded: offer to clear it */}
            {file && (
              <button onClick={clearAll} disabled={busy}
                className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-100 disabled:opacity-40">
                Clear
              </button>
            )}
          </div>

          <p className="mt-3 text-slate-600">{message}</p>

          {/* Spinner, shown only while waiting */}
          {busy && (
            <div className="mt-3 flex items-center justify-center gap-3 text-sm text-slate-500">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
              The first request can take about a minute while the server wakes up.
            </div>
          )}
        </div>


        {/* Filters appear after a successful upload */}
        {options && (
          <Filters options={options} busy={busy} onApply={(f) => send(file, f)} />
        )}

        {/* Cards, charts and table, only when there are matching rows */}
        {data && data.rows > 0 && (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <SummaryCard title="Total Sales" value={money(data.summary.total_sales)} />
              <SummaryCard title="Total Profit" value={money(data.summary.total_profit)} />
              <SummaryCard title="Total Orders" value={num(data.summary.total_orders)} />
            </div>
            <Charts charts={data.charts} />
            <DataTable records={data.records} />
          </>
        )}
      </main>
    </div>
  )
}

export default App