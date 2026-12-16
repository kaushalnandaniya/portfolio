import { useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import ImageLightbox from "./ImageLightbox";
import ProjectVisual, { VisualSpec } from "./ProjectVisual";
import campusLifeOsImage from "@/assets/image.png";
import hackerrankImage from "@/assets/hackerrank_orchestrate.png";
import rehabImage from "@/assets/rehab_snn.png";
import quantImage from "@/assets/quant_engine.png";
import hedgeFundImage from "@/assets/hedge_fund.png";
import transitOpsImage from "@/assets/transit_ops.png";

type Category = "All" | "LLM & AI Systems" | "Compilers & Systems" | "Full-Stack & Voice" | "Quant & Earlier Work";

interface ProjectItem {
  title: string;
  category: Exclude<Category, "All">;
  featured?: boolean;
  tech: string[];
  description: string;
  github: string;
  liveUrl: string | null;
  liveLabel?: string;
  paperUrl?: string | null;
  paperLabel?: string;
  image: string | null;
  visual?: VisualSpec;
}

const Projects = () => {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const categories: Category[] = [
    "All",
    "LLM & AI Systems",
    "Compilers & Systems",
    "Full-Stack & Voice",
    "Quant & Earlier Work",
  ];

  const projects: ProjectItem[] = [
    {
      title: "DAG-KV — Position-Decoupled Graph KV Cache",
      category: "LLM & AI Systems",
      featured: true,
      tech: ["Python", "Triton", "PyTorch", "vLLM / SGLang", "MCP", "PyPI v0.10.1"],
      description:
        "Built this after getting annoyed that prefix caches drop to 0% hits whenever RAG chunks reorder or an early function changes. DAG-KV (pip install dag-kv) stores chunks in a read-only canonical graph, applies Query-Side Adjoint RoPE in Triton SRAM, and repairs cross-chunk boundaries via LSE-bounded CoW blocks, with zero-fork vLLM/SGLang plugins, K8V4 quantization, and an MCP coding-agent server.",
      github: "https://github.com/kaushalnandaniya/dag-kv",
      liveUrl: "https://huggingface.co/spaces/kaushalnandaniya/dag-kv",
      liveLabel: "Playground",
      paperUrl: "https://github.com/kaushalnandaniya/dag-kv/blob/main/paper/dag_kv_arxiv_preprint.pdf",
      paperLabel: "Preprint",
      image: null,
      visual: {
        subtitle: "pip install dag-kv · Apache-2.0",
        stages: ["Canonical KV Graph", "Triton QSA RoPE", "vLLM / SGLang"],
        notes: [
          { value: "4.77× / 4.29×", label: "vs vLLM & SGLang on H200 permuted RAG" },
          { value: "13.13× TTFT", label: "Qwen4-35B-A3B MoE (100% chaos accuracy)" },
          { value: "14.59× / 8.89×", label: "Absorbed DeepSeek MLA speedup & KV ratio" },
          { value: "136+ tests", label: "GPU, CPU fallback & 256K context suites" },
        ],
      },
    },
    {
      title: "SpectraRAG-Agent — Cyclic Agentic RAG & Evals",
      category: "LLM & AI Systems",
      featured: true,
      tech: ["Python", "LangGraph 0.2+", "FastAPI SSE", "Hybrid RRF", "Docker", "PyTest"],
      description:
        "A local-first cyclic LangGraph state machine (planner, retriever, reranker, tool executor, synthesizer, auditor) built with deterministic local adapters and a FastAPI SSE dashboard so retrieval and faithfulness tests run reproducibly without external API keys. Combines dense cosine search with Okapi BM25 via RRF (k=60), confidence pruning, and a self-correction loop.",
      github: "https://github.com/kaushalnandaniya/SpectraRAG-Agent",
      liveUrl: null,
      image: null,
      visual: {
        subtitle: "LangGraph 0.2+ · FastAPI SSE",
        stages: ["Planner", "Hybrid RRF + Pruning", "Auditor Loop"],
        notes: [
          { value: "0.894 MRR@5", label: "+73.7% over dense baseline (520 queries)" },
          { value: "-80.0% tokens", label: "Confidence pruning on retrieved chunks" },
          { value: "1.000 Faithfulness", label: "Benchmark faithfulness with safe abstention" },
          { value: "21 / 21 tests", label: "Deterministic local CI & Docker setup" },
        ],
      },
    },
    {
      title: "SpecInfer — On-Device MLX Alignment & Serving",
      category: "LLM & AI Systems",
      featured: true,
      tech: ["Apple MLX", "Medusa", "H2O KV-Cache", "4-bit AWQ", "DPO / RLAIF", "MoE-LoRA"],
      description:
        "Built natively in Apple MLX (mlx.core) to explore Hindi/English alignment on Apple Silicon unified memory without degrading English reasoning. Implements DPO + InfoNCE contrastive loss + RLAIF self-play and dynamic MoE-LoRA routing from scratch, alongside 3-head Medusa speculative decoding, H2O KV-cache eviction, and 4-bit AWQ quantization.",
      github: "https://github.com/kaushalnandaniya/Apple-Intelligence-Indic-Align",
      liveUrl: null,
      image: null,
      visual: {
        subtitle: "Apple MLX (mlx.core) · Apple Silicon UMA",
        stages: ["DPO + InfoNCE", "MoE-LoRA", "Medusa + H2O/AWQ"],
        notes: [
          { value: "2.5–3.0×", label: "Medusa tree-attention speculative decoding" },
          { value: "~68 ms / step", label: "Compiled multi-objective @mx.compile step" },
          { value: "H2O + 4-bit AWQ", label: "Attention-sink eviction & salient scaling" },
          { value: "1.00 DPO acc", label: "RLAIF self-play with InfoNCE regularization" },
        ],
      },
    },
    {
      title: "MLIR-TensorOpt — Deep Learning Compiler",
      category: "Compilers & Systems",
      featured: true,
      tech: ["Modern C++17/20", "LLVM / MLIR", "Torch-MLIR", "SIMD", "FP8 / BF16", "CTest"],
      description:
        "An end-to-end MLIR compiler pipeline lowering PyTorch attention, MLP, and batched GEMM blocks across torch, linalg-on-tensors, memref, and vector dialects down to LLVM IR. Includes custom C++ rewrite passes for Attention Fusion, L1/SRAM loop tiling (M=64, N=64, K=32), one-shot bufferization, and FP32/BF16/FP8 numerical drift verification.",
      github: "https://github.com/kaushalnandaniya/MLIR-TensorOpt",
      liveUrl: null,
      image: null,
      visual: {
        subtitle: "C++17/20 · LLVM / MLIR Stack",
        stages: ["Torch-MLIR", "Fusion + Tiling", "Vector / LLVM IR"],
        notes: [
          { value: "1.37× speedup", label: "Fused attention pass vs PyTorch eager" },
          { value: "-15% p99", label: "Lower tail latency via L1/SRAM tiling" },
          { value: "≥0.9986 cos sim", label: "Validated across FP32, BF16 & FP8 (E4M3/E5M2)" },
          { value: "25 CTests", label: "Multi-OS GitHub Actions CI (LLVM 18/22)" },
        ],
      },
    },
    {
      title: "Million-LLMs — Zero-Inference Query Router",
      category: "LLM & AI Systems",
      featured: true,
      tech: ["Python", "PyTorch", "XGBRanker", "BGE / E5", "Gemma-2B", "NIST TREC"],
      description:
        "Built for the NIST TREC Million LLMs Track: given a prompt and 150 candidate LLMs, rank the best models in under 15 ms without querying any model at test time. Fuses Wikipedia category embeddings (BGE-large, E5-large), Gemma-2B causal cross-encoder logits, and k-NN uncertainty features under 5-fold GroupKFold splits.",
      github: "https://github.com/kaushalnandaniya/Million-LLMs",
      liveUrl: null,
      paperUrl: "https://github.com/kaushalnandaniya/Million-LLMs/blob/main/docs/project_report.pdf",
      paperLabel: "Report",
      image: null,
      visual: {
        subtitle: "NIST TREC · 48,300 Query-LLM Pairs",
        stages: ["Category + Gemma-2B", "k-NN Uncertainty", "XGBRanker L2R"],
        notes: [
          { value: "0.3990 nDCG@10", label: "+148.8% over official TREC baseline (0.1604)" },
          { value: "0.4327 MRR", label: "+90.7% lift under 5-fold GroupKFold" },
          { value: "<15 ms", label: "Metadata-only test-time routing latency" },
          { value: "150 LLMs", label: "Evaluated across 322 queries & 23 features" },
        ],
      },
    },
    {
      title: "Titan — Vectorized Lakehouse Query Engine",
      category: "Compilers & Systems",
      featured: true,
      tech: ["Rust", "Apache Arrow", "Parquet", "SIMD", "mimalloc", "SwissTables"],
      description:
        "A vectorized, asynchronous SQL query engine built from scratch in Rust. Replaces row-at-a-time Volcano iterators with zero-copy Apache Arrow arrays, sqlparser-rs, lock-free morsel-driven work stealing across worker threads, mimalloc, hashbrown SwissTables, and late-materialized integer dictionary encoding.",
      github: "https://github.com/kaushalnandaniya/Titan",
      liveUrl: null,
      image: null,
      visual: {
        subtitle: "Systems Rust · Apache Arrow",
        stages: ["Parquet Scan", "Morsel Work-Stealing", "Late Materialization"],
        notes: [
          { value: "27.48 ms", label: "5,000,000 rows aggregated on SQL query" },
          { value: "181.95M/s", label: "Columnar scan & filter throughput" },
          { value: "3.93× speedup", label: "Scaling across 8 CPU worker threads" },
          { value: "-70% latency", label: "From dictionary encoding (90.8 → 27.5 ms)" },
        ],
      },
    },
    {
      title: "RozHisaab — Voice-First Doorstep Ledger",
      category: "Full-Stack & Voice",
      featured: true,
      tech: ["Next.js", "TypeScript", "Prisma", "Indic NLP", "Gemini / Whisper", "Docker"],
      description:
        "Voice-first daily ledger for Indian households and local delivery vendors (milk, 20L water cans, presswala, tiffin, domestic help). Supports 3-second compound voice logs across Hindi, Hinglish, Gujarati, Marathi, and English with atomic multi-item writes, batch undo, family sync codes, and 1-tap WhatsApp & UPI settlement.",
      github: "https://github.com/kaushalnandaniya/RozHisaab",
      liveUrl: "https://rozhisaab.onrender.com/",
      liveLabel: "Visit",
      image: null,
      visual: {
        subtitle: "Next.js · Prisma · Vernacular Voice",
        stages: ["Indic Voice Log", "Atomic Ledger", "WhatsApp + UPI"],
        notes: [
          { value: "5 Languages", label: "Hindi, Hinglish, Gujarati, Marathi & English" },
          { value: "Atomic Undo", label: "Single-transaction compound batch writes" },
          { value: "2-Sided Sync", label: "Household sync codes & linked vendor inbox" },
          { value: "1-Tap Settle", label: "Generated WhatsApp bills & UPI links" },
        ],
      },
    },
    {
      title: "Campus Life OS — Academic Inbox & Schedule OS",
      category: "Full-Stack & Voice",
      featured: true,
      tech: ["Next.js", "TypeScript", "Supabase", "NextAuth", "Gmail & Calendar API", "Groq / Gemini"],
      description:
        "Built for university students (.ac.in) to stop missing assignment and exam deadlines buried in mail. Uses Vercel Cron to sync linked Gmail inboxes, extracts deadlines with Gemini, generates non-overlapping 14-day study blocks synced two-way with Google Calendar, and includes a Groq (Llama 3.3 70B) voice/chat assistant plus Siri Shortcuts webhook.",
      github: "https://github.com/kaushalnandaniya/Campus-Life-OS",
      liveUrl: "https://www.campuslifeos.site",
      liveLabel: "Visit",
      image: campusLifeOsImage,
    },
    {
      title: "Epsilon — Low-Latency HFT Prototype",
      category: "Compilers & Systems",
      tech: ["C++20", "SIMD", "Hardware Bitmasks", "L1 Cache", "Zero-Allocation"],
      description:
        "An experimental C++20 order-book and tick-matching prototype focused on mechanical sympathy—keeping the entire hot path inside CPU registers and L1 cache without heap allocations or OS syscalls, benchmarked at 4.19 ns per event on Apple Silicon M2.",
      github: "https://github.com/kaushalnandaniya/Epsilon",
      liveUrl: null,
      image: null,
      visual: {
        subtitle: "C++20 · Register / L1 Cache Prototype",
        stages: ["Bitmask Book", "SIMD Signals", "Order Dispatch"],
        notes: [
          { value: "4.19 ns", label: "Measured hot-path tick loop on Apple M2" },
          { value: "0 allocs", label: "No malloc/syscalls on execution path" },
        ],
      },
    },
    {
      title: "Derivatives Pricing & Risk Engine",
      category: "Quant & Earlier Work",
      tech: ["Python", "NumPy", "SciPy", "Docker", "Prometheus"],
      description:
        "Black-Scholes and Monte Carlo pricing engine for European options featuring vectorized Greeks, variance reduction, convergence analysis, and interactive pricing visualizations.",
      github: "https://github.com/kaushalnandaniya/Quantitative-Derivatives-Pricing-Risk-Engine",
      liveUrl: "https://quant-engine-beta.vercel.app",
      liveLabel: "Visit",
      image: quantImage,
    },
    {
      title: "Hedge Fund Time-Series Forecasting",
      category: "Quant & Earlier Work",
      tech: ["Python", "LightGBM", "PyTorch", "LSTM / GRU", "Quantile Regression"],
      description:
        "Two-Model K-Fold architecture for the Kaggle Hedge Fund forecasting competition, scoring 0.2777 on test data (2nd place out of 982 teams). Explored ARIMA, RNN/LSTM/GRU, and a Precision + Range split of 90 ensembled LightGBM boosters across 5.3M+ rows.",
      github: "https://github.com/kaushalnandaniya/HedgeFund_TimeSeriesForcasting",
      liveUrl: null,
      image: hedgeFundImage,
    },
    {
      title: "TransitOps — Fleet Management",
      category: "Full-Stack & Voice",
      tech: ["Next.js 15", "TypeScript", "Prisma 6", "Supabase", "Upstash Redis", "Tailwind CSS"],
      description:
        "Transport operations platform built for the Odoo Hackathon 2026 with automatic status transitions, role-based access control, Redis-backed OTP authentication, and driver onboarding workflows.",
      github: "https://github.com/kaushalnandaniya/Odoo_Hackathon_2026",
      liveUrl: "https://transitops-neon.vercel.app",
      liveLabel: "Visit",
      image: transitOpsImage,
    },
    {
      title: "Hackerrank Orchestrator",
      category: "Quant & Earlier Work",
      tech: ["Python", "Gemini 2.5 Flash", "Schema Validation", "Retry Backoff"],
      description:
        "Built for the 24-hour HackerRank Orchestrate hackathon to verify visual evidence in damage claims across cars, laptops, and packages. Combines Gemini 2.5 Flash with deterministic Python constraint checks and strict schema coercion (95.45% evaluation score).",
      github: "https://github.com/kaushalnandaniya/HackerRank_Orchestrate",
      liveUrl: null,
      image: hackerrankImage,
    },
    {
      title: "Rehab Kinematics Baseline (STGCN)",
      category: "Quant & Earlier Work",
      tech: ["Python", "TensorFlow / Keras 3", "ST-GCN", "LSTM"],
      description:
        "Early TensorFlow/Keras 3 implementation of ST-GCN + LSTM + MLP regression on the KiMoRe dataset before transitioning to PyTorch Spiking Transformers for the SpikeSTA and EcoSpike manuscripts.",
      github: "https://github.com/kaushalnandaniya/STGCN-rehab",
      liveUrl: null,
      image: rehabImage,
    },
  ];

  const isAllView = activeCategory === "All";
  const filteredProjects = isAllView
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const showcaseProjects = isAllView
    ? filteredProjects.filter((p) => p.featured)
    : filteredProjects;
  const compactProjects = isAllView
    ? filteredProjects.filter((p) => !p.featured)
    : [];

  return (
    <section id="projects" className="bg-background">
      <ImageLightbox
        src={lightboxImage?.src || ""}
        alt={lightboxImage?.alt || ""}
        isOpen={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        <p className="text-eyebrow font-display text-foreground mb-4">Projects</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <h2 className="text-section font-display text-foreground max-w-2xl">
            Selected work.
          </h2>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Cards */}
        <div className="space-y-8">
          {showcaseProjects.map((project, index) => (
            <article key={project.title} className="surface-card overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0 items-stretch">
                <div
                  className={`relative order-1 ${
                    project.image ? "cursor-pointer group overflow-hidden" : ""
                  } ${index % 2 === 1 ? "md:order-2" : ""} flex items-stretch justify-center min-h-[280px] md:min-h-[420px]`}
                  onClick={() => {
                    if (project.image) setLightboxImage({ src: project.image, alt: project.title });
                  }}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : project.visual ? (
                    <ProjectVisual spec={project.visual} />
                  ) : null}
                </div>

                <div className={`p-8 md:p-12 flex flex-col justify-center order-2 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="text-caption uppercase tracking-wider text-muted-foreground mb-3">
                    {String(index + 1).padStart(2, "0")} - {project.category}
                  </p>
                  <h3 className="font-display text-[28px] md:text-[36px] font-bold tracking-tight text-foreground mb-4 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-[17px] text-muted-foreground leading-relaxed mb-6 max-w-md">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-[12px] text-muted-foreground bg-background rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4 items-center">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-azure"
                      >
                        {project.liveLabel || "Visit"}
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      Source <ArrowUpRight className="w-4 h-4 ml-0.5" />
                    </a>
                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <FileText className="w-4 h-4 mr-1" />
                        {project.paperLabel || "Paper"}
                        <ArrowUpRight className="w-4 h-4 ml-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Grid for Quant, Hackathons & Earlier Work */}
        {compactProjects.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-[24px] font-semibold tracking-tight text-foreground mb-6">
              Quant, Hackathons &amp; Earlier Work
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {compactProjects.map((project) => (
                <article key={project.title} className="surface-card overflow-hidden flex flex-col">
                  {project.image ? (
                    <div
                      className="relative h-52 cursor-pointer group overflow-hidden border-b border-border/60"
                      onClick={() => setLightboxImage({ src: project.image!, alt: project.title })}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  ) : project.visual ? (
                    <div className="border-b border-border/60">
                      <ProjectVisual spec={project.visual} compact />
                    </div>
                  ) : null}

                  <div className="p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-caption uppercase tracking-wider text-muted-foreground mb-2">
                        {project.category}
                      </p>
                      <h4 className="font-display text-[22px] font-bold tracking-tight text-foreground mb-2.5 leading-snug">
                        {project.title}
                      </h4>
                      <p className="text-[15px] text-muted-foreground leading-relaxed mb-5">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tech.map((t) => (
                          <span key={t} className="px-2.5 py-1 text-[11px] text-muted-foreground bg-background rounded-full">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 items-center">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-[14px] font-medium text-[hsl(211,100%,40%)] hover:underline"
                          >
                            {project.liveLabel || "Visit"} <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-[14px] text-[hsl(211,100%,40%)] hover:underline"
                        >
                          Source <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
