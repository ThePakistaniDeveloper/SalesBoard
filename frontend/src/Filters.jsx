import { useState } from 'react'

// Starting values: an empty string means "no filter"
const EMPTY = { Region: '', Category: '', Segment: '', start: '', end: '' }

function Filters({ options, onApply, busy }) {
  const [values, setValues] = useState(EMPTY) // what the user has picked

  // Update one filter and keep the others
  function change(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  // Clear every filter and show all the data again
  function reset() {
    setValues(EMPTY)
    onApply(EMPTY)
  }

  return (
    <div className="mt-4 flex flex-wrap items-end gap-4 rounded-lg bg-white p-4 shadow">
      {/* One dropdown each for Region, Category and Segment */}
      {Object.entries(options).map(([name, choices]) => (
        <label key={name} className="text-sm text-slate-600">
          {name}
          <select name={name} value={values[name]} onChange={change}
            className="mt-1 block rounded border p-1">
            <option value="">All</option>
            {choices.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
      ))}

      {/* Date range */}
      <label className="text-sm text-slate-600">
        From
        <input type="date" name="start" value={values.start} onChange={change}
          className="mt-1 block rounded border p-1" />
      </label>
      <label className="text-sm text-slate-600">
        To
        <input type="date" name="end" value={values.end} onChange={change}
          className="mt-1 block rounded border p-1" />
      </label>

      <button onClick={() => onApply(values)} disabled={busy}
        className="rounded bg-blue-600 px-4 py-1 text-white disabled:opacity-40">Apply</button>
      <button onClick={reset} disabled={busy}
        className="rounded border px-4 py-1 disabled:opacity-40">Reset</button>
    </div>
  )
}

export default Filters