import { ArrowUpRight, FileText } from "lucide-react";

const Publications = () => {
  const publications = [
    {
      title: "SpikeSTA: Energy-Efficient Clinical Kinematic Scoring via Spatiotemporal Spiking Transformers and LSTMs",
      venue: "Pattern Recognition Letters (Elsevier)",
      status: "Under Review",
      role: "First Author",
      summary:
        "Replaces global temporal pooling with a 4-layer Spiking LSTM readout and time-frequency spike routing so the network keeps exact movement chronology while maintaining 83.58% sparsity.",
      links: [],
    },
    {
      title: "EcoSpike: A Multiplier-Free Spiking Transformer with Distal Skeletal Attention for Physical Rehabilitation Assessment",
      venue: "Neurocomputing (Elsevier)",
      status: "Submitted",
      role: "First Author",
      summary:
        "Uses a zero-MAC hidden backbone (97.14M synaptic ops), residual re-spiking, and an anatomically grounded distal joint attention mask for continuous clinical scoring on KiMoRe.",
      links: [],
    },
    {
      title: "DAG-KV: Position-Decoupled Graph KV Cache with Query-Side Adjoint RoPE and LSE-Bounded Sparse Bridge Repair",
      venue: "Technical Preprint · PyPI v0.10.1",
      status: "Preprint",
      role: "Sole Author",
      summary:
        "Counter-rotates queries in Triton SRAM registers and uses associative WY/UT operators so cached KV blocks stay immutable and reusable in any chunk order across GQA, MLA, and hybrid DeltaNet models.",
      links: [
        { label: "Preprint PDF", href: "https://github.com/kaushalnandaniya/dag-kv/blob/main/paper/dag_kv_arxiv_preprint.pdf" },
        { label: "Repo", href: "https://github.com/kaushalnandaniya/dag-kv" },
      ],
    },
    {
      title: "Million-LLMs: Zero-Inference Query Routing via Topic-Aware Learning-to-Rank",
      venue: "NIST TREC Million LLMs Track Report",
      status: "Technical Report",
      role: "Sole Author",
      summary:
        "Ranks 150 candidate LLMs in under 15 ms without test-time inference by combining Wikipedia category embeddings, Gemma-2B cross-encoder logits, and k-NN uncertainty features in XGBRanker.",
      links: [
        { label: "Report PDF", href: "https://github.com/kaushalnandaniya/Million-LLMs/blob/main/docs/project_report.pdf" },
        { label: "Repo", href: "https://github.com/kaushalnandaniya/Million-LLMs" },
      ],
    },
  ];

  return (
    <section id="publications" className="bg-card">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">Publications</p>
        <h2 className="text-section font-display text-foreground mb-12 max-w-3xl">
          Papers &amp; technical write-ups.
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {publications.map((pub) => (
            <article key={pub.title} className="surface-recessed p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-caption uppercase tracking-wider text-[hsl(211,100%,40%)] font-medium">
                    {pub.status}
                  </span>
                  <span className="text-[12px] text-muted-foreground bg-card px-2.5 py-0.5 rounded-full">
                    {pub.role}
                  </span>
                </div>
                <h3 className="font-display text-[21px] font-semibold tracking-tight text-foreground mb-2 leading-snug">
                  {pub.title}
                </h3>
                <p className="text-[14px] font-medium text-foreground/75 mb-3">{pub.venue}</p>
                <p className="text-[16px] text-muted-foreground leading-relaxed">{pub.summary}</p>
              </div>

              {pub.links.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-border">
                  {pub.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[14px] text-[hsl(211,100%,40%)] hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
