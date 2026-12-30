import Reveal from './Reveal'

// Big statements that appear one by one while scrolling
const LINES = [
  { big: 'See the totals.', small: 'Sales, profit and orders at a glance.' },
  { big: 'Spot the trends.', small: 'Monthly sales, regions and categories.' },
  { big: 'Dig into details.', small: 'Filter and browse every record.' },
]

function Features() {
  return (
    <div className="mt-16 space-y-28 pb-24 text-center">
      {LINES.map((line) => (
        <Reveal key={line.big}>
          {/* Gradient-coloured headline */}
          <h2 className="bg-linear-to-r from-blue-600 to-emerald-500 bg-clip-text pb-2 text-4xl font-extrabold text-transparent sm:text-6xl">
            {line.big}
          </h2>
          <p className="mt-3 text-lg text-slate-500">{line.small}</p>
        </Reveal>
      ))}
    </div>
  )
}

export default Features