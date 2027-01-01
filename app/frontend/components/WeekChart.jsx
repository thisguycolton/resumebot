const SHADES = ['bg-night/10', 'bg-night/30', 'bg-night/60', 'bg-night']

// A week of hours as a heat map: one row per day, one cell per hour.
export default function WeekChart({ chart }) {
  return (
    <figure className="w-full text-night">
      <figcaption className="text-sm font-semibold">{chart.title}</figcaption>
      <div role="img" aria-label={chart.alt} className="mt-4 space-y-1">
        {chart.days.map(({ label, levels }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-8 shrink-0 text-xs font-medium">{label}</span>
            <div className="grid flex-1 grid-cols-24 gap-0.5 sm:gap-1">
              {[...levels].map((level, hour) => (
                <span key={hour} className={`h-5 rounded-xs sm:h-6 ${SHADES[level]}`} />
              ))}
            </div>
          </div>
        ))}
        <div className="flex gap-2 pt-1 text-xs font-medium">
          <span className="w-8 shrink-0" />
          <div className="grid flex-1 grid-cols-4">
            {chart.hours.map((hour) => <span key={hour}>{hour}</span>)}
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="mt-4 flex items-center gap-1.5 text-xs font-medium">
        {chart.low}
        {SHADES.map((shade) => <span key={shade} className={`size-4 rounded-xs ${shade}`} />)}
        {chart.high}
      </p>
    </figure>
  )
}
