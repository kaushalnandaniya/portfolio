import { ArrowUpRight } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      title: "Kaggle Hedge Fund Forecasting",
      highlight: "2nd Place Globally · 982 Teams",
      description:
        "Scored 0.2777 on test data to finish 2nd out of 982 international teams using a Precision + Range ensemble of 90 LightGBM boosters.",
      link: "https://github.com/kaushalnandaniya/HedgeFund_TimeSeriesForcasting",
      external: true,
    },
    {
      title: "Kaggle Competition Expert",
      highlight: "Global Rank: 285",
      description:
        "Ranked in the top tier on Kaggle across competitive tabular and financial time-series modeling competitions.",
      link: "https://www.kaggle.com/kaushalnandania",
      external: true,
    },
    {
      title: "First-Author Research",
      highlight: "Elsevier PRL & Neurocomputing",
      description:
        "First author on SpikeSTA (Pattern Recognition Letters, Under Review) and EcoSpike (Neurocomputing, Submitted) on spiking transformers for clinical kinematics.",
      link: "#publications",
      external: false,
    },
    {
      title: "JEE Mains 2023",
      highlight: "AIR 12,111 · 98.98 Percentile",
      description:
        "Placed in the top ~1% nationally out of 1.2M+ candidates across India, with 99+ percentile standing in Mathematics and Physics.",
      link: null,
      external: false,
    },
    {
      title: "Winter of Code (ML Track)",
      highlight: "2nd Place · Microsoft Tech Club",
      description:
        "Finished as runner-up (2nd place) in the Machine Learning track organized by the Microsoft Technical Club.",
      link: null,
      external: false,
    },
    {
      title: "Codeforces & LeetCode",
      highlight: "CF Pupil (1248) · LC (1595)",
      description:
        "Regular problem solver across Codeforces and LeetCode focused on algorithms, graphs, and data structures under contest time limits.",
      link: "https://codeforces.com/profile/Kaushal_Nandaniya",
      external: true,
    },
  ];

  return (
    <section id="achievements" className="bg-background">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">Achievements</p>
        <h2 className="text-section font-display text-foreground mb-12 max-w-3xl">
          Competitions, rankings &amp; research.
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {achievements.map((a) => (
            <div key={a.title} className="surface-card p-8 flex flex-col">
              <p className="text-caption uppercase tracking-wider text-[hsl(211,100%,40%)] mb-3 min-h-[1.75rem]">
                {a.highlight}
              </p>
              <h3 className="font-display text-[24px] font-semibold tracking-tight text-foreground mb-3 leading-tight">
                {a.title}
              </h3>
              <p className="text-[16px] text-muted-foreground leading-snug flex-1">{a.description}</p>
              {a.link && (
                <a
                  href={a.link}
                  target={a.external ? "_blank" : undefined}
                  rel={a.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-0.5 text-[14px] text-[hsl(211,100%,40%)] hover:underline mt-5"
                >
                  View <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
