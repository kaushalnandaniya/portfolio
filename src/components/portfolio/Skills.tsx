const Skills = () => {
  const skillCategories = [
    {
      title: "LLM Systems & ML",
      skills: [
        "PyTorch & Apple MLX",
        "Triton & vLLM / SGLang",
        "KV-Cache & Speculative Decoding",
        "DPO, RLAIF & 4-bit AWQ",
        "LangGraph & Hybrid RRF",
        "Spiking Neural Networks",
        "XGBoost, LightGBM & scikit-learn",
      ],
    },
    {
      title: "Languages & Compilers",
      skills: [
        "Python",
        "Modern C++ (C++17/20)",
        "Rust",
        "TypeScript & JavaScript",
        "SQL",
        "LLVM / MLIR (torch, linalg, vector)",
        "SIMD",
      ],
    },
    {
      title: "Backend, Web & Data",
      skills: [
        "Next.js & React",
        "FastAPI & Node.js",
        "PostgreSQL & Supabase",
        "Prisma & Redis",
        "Apache Arrow & Parquet",
        "REST APIs & SSE",
        "Google OAuth & Calendar APIs",
      ],
    },
    {
      title: "Tooling & Core CS",
      skills: [
        "Docker & GitHub Actions",
        "PyTest & CTest",
        "MCP Servers",
        "Data Structures & Algorithms",
        "Operating Systems & DBMS",
        "System Design",
        "Git & Linux",
      ],
    },
  ];

  return (
    <section id="skills" className="bg-card">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">Skills</p>
        <h2 className="text-section font-display text-foreground mb-12 max-w-3xl">
          The tools I reach for.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category) => (
            <div key={category.title} className="surface-recessed p-7">
              <p className="text-caption uppercase tracking-wider text-muted-foreground mb-5">
                {category.title}
              </p>
              <div className="space-y-2.5">
                {category.skills.map((skill) => (
                  <div key={skill} className="text-[16px] text-foreground leading-snug">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
