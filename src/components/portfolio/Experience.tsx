const Experience = () => {
  const experiences = [
    {
      year: "2026",
      org: "Dhirubhai Ambani University (DA-IICT)",
      role: "Research Intern · Neuromorphic Vision & Spiking Transformers · Advisor: Prof. Srimanta Mandal",
      period: "May – July 2026",
      points: [
        "Worked on skeleton-based clinical rehabilitation scoring, tackling \"temporal blindness\" where standard global average pooling erases exercise sequence order.",
        <>Built <strong>SpikeSTA</strong> in PyTorch by routing spatial, temporal, and frequency-domain features into a 4-layer Spiking LSTM stack, reaching 0.373 MAE and 0.513 RMSE on KiMoRe at 83.58% sparsity (28× theoretical energy reduction over continuous baselines like <a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=9709340" target="_blank" rel="noopener noreferrer" className="text-[hsl(211,100%,40%)] hover:underline">Deb et al.</a>).</>,
        "Followed up with EcoSpike, a multiplier-free spiking transformer with residual re-spiking and distal skeletal attention (77.76% structural sparsity), cutting 5-fold KiMoRe RMSE by 25.3% over adapted Spikformer baselines at 32.9 FPS on an RTX 2080 Ti.",
      ],
    },
  ];

  return (
    <section id="experience" className="bg-background">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">Experience</p>
        <h2 className="text-section font-display text-foreground mb-12 max-w-3xl">
          Where I've been working.
        </h2>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.org} className="surface-card p-8 md:p-10 grid md:grid-cols-[180px_1fr] gap-8 items-start">
              <div className="font-display text-[40px] md:text-[56px] font-bold tracking-tight leading-none text-foreground">
                {exp.year}
              </div>
              <div>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-[24px] font-semibold font-display text-foreground tracking-tight">
                      {exp.org}
                    </h3>
                    <p className="text-[17px] text-muted-foreground mt-0.5">{exp.role}</p>
                  </div>
                  <span className="self-start shrink-0 px-3 py-1 rounded-full bg-background text-[13px] font-medium text-muted-foreground">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {exp.points.map((point, i) => (
                    <li key={i} className="text-[17px] text-muted-foreground leading-snug">
                      - {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
