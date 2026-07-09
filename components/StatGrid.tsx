export function StatGrid() {
  const stats = [
    { label: 'Accuracy', value: '±0.1 lb' },
    { label: 'Setup', value: 'Under 2 min' },
    { label: 'Capacity', value: '1,200 lbs' },
    { label: 'Platform', value: '36″ × 48″' },
    { label: 'Connectivity', value: 'Bluetooth' },
    { label: 'Charge', value: 'USB-C' },
    { label: 'For', value: 'Home & clinical' },
  ]

  return (
    <section aria-label="Product specifications" className="bg-parchment border-y border-charcoal/10">
      <dl className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y divide-charcoal/10">
        {stats.map(({ label, value }) => (
          <div key={label} className="p-8 md:p-10 flex flex-col gap-3">
            <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-taupe">
              {label}
            </dt>
            <dd className="font-display text-4xl md:text-5xl text-charcoal leading-none">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
