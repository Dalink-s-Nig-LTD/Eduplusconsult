const Stats = () => {
  const stats = [
    { number: "5,000", label: "Students Home & Abroad" },
    { number: "60+", label: "Degree Programs" },
    { number: "155+", label: "Certified Teachers" },
    { number: "2,000+", label: "Current Students" },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl lg:text-6xl font-bold text-navy mb-3">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
