export function KpiBand() {
  const kpis = [
    { value: '↑60%', label: 'faster check-ins' },
    { value: '↓90%', label: 'overlaps' },
    { value: '↓70%', label: 'reporting time' },
    { value: '90%+', label: 'complete repeat-guest profiles' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label}>
              <p className="text-4xl font-extrabold sm:text-5xl font-headline text-accent">{kpi.value}</p>
              <p className="mt-2 text-lg text-gray-300">{kpi.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
