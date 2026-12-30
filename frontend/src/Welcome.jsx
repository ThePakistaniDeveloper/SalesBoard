// The three steps shown in "How it works"
const STEPS = [
  { title: 'Upload', text: 'Scroll ↓ to choose your sales CSV file.' },
  { title: 'Analyse', text: 'Totals and charts are prepared for you.' },
  { title: 'Explore', text: 'Filter by region, category, segment or date.' },
]

// Glide slowly down to the upload box
function scrollToUpload() {
  const box = document.getElementById('upload')
  const start = window.scrollY
  // Stop where the box sits in the middle of the screen
  const distance = box.getBoundingClientRect().top
    - (window.innerHeight - box.offsetHeight) / 2
  const duration = 2000 // milliseconds; raise it to go slower
  let began = null

  // Runs once per screen frame, moving a little each time
  function step(time) {
    began ??= time
    const t = Math.min((time - began) / duration, 1) // progress, 0 to 1
    const eased = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t) // gentle start and end
    window.scrollTo(0, start + distance * eased)
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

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
          <div key={step.title}
            onClick={i === 0 ? scrollToUpload : undefined} //Call the Function to Scroll 
            className={`relative h-full rounded-xl bg-white p-6 shadow-sm ${
              i === 0 ? 'cursor-pointer hover:ring-2 hover:ring-blue-600' : ''
            }`}>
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