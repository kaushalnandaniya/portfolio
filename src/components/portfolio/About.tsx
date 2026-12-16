const About = () => {
  return (
    <section id="about" className="bg-card">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">About</p>
        <h2 className="text-section font-display text-foreground mb-12 max-w-3xl leading-tight">
          I like figuring out why systems are slow or wrong, and building cleaner ones from scratch.
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-6 text-body-lg text-muted-foreground max-w-xl">
            <p>
              I'm a final-year <span className="text-foreground font-medium">Mathematics and Computing</span> student at DA-IICT, Gandhinagar (2023–2027). Most of my time goes into LLM inference infrastructure, agentic retrieval, MLIR compiler passes, and low-level systems in Python, C++, and Rust.
            </p>
            <p>
              A lot of my projects started from getting annoyed at a real bottleneck: prefix caches dropping to zero hits when RAG chunks reorder (<span className="text-foreground font-medium">dag-kv</span>), RAG pipelines guessing instead of abstaining (<span className="text-foreground font-medium">SpectraRAG</span>), or spiking networks losing temporal order in clinical scoring (<span className="text-foreground font-medium">SpikeSTA</span>).
            </p>
            <p>
              Outside research and systems work, I've competed in Kaggle forecasting, solved competitive programming problems, and built practical tools for students and local vendors. Open to 2027 internships and full-time roles in ML systems, AI engineering, or backend/systems.
            </p>
          </div>

          <div className="grid gap-5">
            <div className="surface-recessed p-7">
              <p className="text-caption uppercase tracking-wider text-muted-foreground mb-2">Current Focus</p>
              <p className="text-[17px] text-foreground leading-snug">
                LLM Inference &amp; KV Caching · MLIR Compilers · Retrieval &amp; Evals · Spiking Transformers
              </p>
            </div>
            <div className="surface-recessed p-7">
              <p className="text-caption uppercase tracking-wider text-muted-foreground mb-2">Education</p>
              <p className="text-[17px] text-foreground">B.Tech (Hons.) in Mathematics &amp; Computing</p>
              <p className="text-[14px] text-muted-foreground mt-1">
                Dhirubhai Ambani University (DA-IICT), Gandhinagar · 2023 – 2027
              </p>
            </div>
            <div className="surface-recessed p-7">
              <p className="text-caption uppercase tracking-wider text-muted-foreground mb-2">Quick Context</p>
              <p className="text-[16px] text-foreground leading-snug">
                Published <span className="font-medium">dag-kv</span> on PyPI · Two first-author Elsevier manuscripts · Kaggle Competition Expert (#285)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
