// The three steps shown in "How it works"
const STEPS = [
  { title: 'Upload', text: 'Choose your sales CSV file.' },
  { title: 'Analyse', text: 'Totals and charts are prepared for you.' },
  { title: 'Explore', text: 'Filter by region, category, segment or date.' },
]

// Start screen, shown before any file is chosen
function Welcome() {
  return (
    <div className="mb-6 text-center">
      {/* Headline and short description */}
      <h2 className="mt-4 text-3xl font-bold text-slate-800 sm:text-5xl">
        Turn your sales CSV into <span className="text-blue-600">insights</span>
      </h2>
      <p className="mt-4 text-lg text-slate-500">
        Upload a file and see your totals, trends and records in one place.
      </p>
      
      {/* How it works: one card for each step */}
      <div className="mt-8 grid gap-10 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative h-full rounded-xl bg-white p-6 shadow-sm">
            {/* Step number in a circle */}
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mt-3 font-semibold text-slate-800">{step.title}</h3>
            <p className="mt-1 text-sm text-slate-500">

                {/* Arrow to the next step (not after the last one) */}
                {i < STEPS.length - 1 && (
              <span aria-hidden="true"
                className="absolute -bottom-9 left-1/2 -translate-x-1/2 rotate-90 text-5xl text-blue-600 sm:-right-10 sm:bottom-auto sm:left-auto sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2 sm:rotate-0">
                →
              </span>
                )} {step.text}
            </p>
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default Welcome