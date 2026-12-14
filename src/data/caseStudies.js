import { site } from "./site.js";

export const caseStudies = [
  {
    id: "datapype",
    affiliation: "DCU Molecular Design Group",
    title: "DataPype",
    subtitle: "Virtual screening for drug discovery",
    visual: "pipeline",
    caption: "Illustrative compound ranking",
    summary:
      "I built DataPype to rank small molecules against a selected protein. In my dissertation I used it to compare five targets linked to neurodegeneration.",
    points: [
      "Combined OpenEye OMEGA, FRED and ROCS with RDKit pharmacophore screening.",
      "Benchmarked known actives against decoys using ROC-AUC, enrichment factors and BEDROC.",
      "Compared screening performance for SIGMAR1, HDAC6, GSK3B, TBK1 and VCP.",
    ],
    links: [
      { label: "Interactive dissertation companion", href: site.links.dissertationApp },
      { label: "MSc dissertation (PDF)", href: site.links.dissertation },
      { label: "EGFR dashboard", href: "https://github.com/kevincallan/datapype-ui" },
    ],
  },
  {
    id: "agentic",
    affiliation: "Applied AI systems",
    title: "AI agents & retrieval",
    subtitle: "Source attribution and evaluation",
    visual: "agent",
    caption: "Retrieval and evaluation loop",
    summary:
      "I build systems that retrieve evidence for language models and evaluate how well their answers reflect that evidence.",
    points: [
      "Design how agents call tools, pass results between steps and handle failures.",
      "Trace answers to their sources and test how changes in retrieval affect the result.",
    ],
    links: [
      { label: "Retrieval pipelines", href: "https://github.com/kevincallan/info_retrieval_pipelines" },
      { label: "Parameter Golf", href: "https://github.com/kevincallan/parameter-golf" },
    ],
  },
  {
    id: "genomics",
    affiliation: "Trinity College Dublin",
    title: "Genomics & multi-omics",
    subtitle: "RNA-seq and gene expression",
    visual: "genome",
    caption: "Illustrative read alignment and expression profile",
    summary:
      "How much does a preprocessing choice change a biological finding? The original Panomica pipeline compares RNA-seq trimming methods side by side and tracks their effects through differential expression.",
    points: [
      "Run quality control, trimming, alignment and quantification in versioned environments.",
      "Investigate disease pathways with gene expression and co-expression networks.",
      "Related projects include sequence-to-function modelling and ancient pathogen analysis.",
    ],
    links: [
      { label: "Panomica in the dissertation", href: site.links.dissertationApp + "?slide=panomica" },
      { label: "AlphaGenome research", href: "https://github.com/kevincallan/alphagenome_research" },
      { label: "Ancient metagenomics", href: "https://github.com/kevincallan/AncientMetaGenomicPathogenicAnalysis" },
    ],
  },
  {
    id: "integrity",
    affiliation: "Meta",
    title: "Integrity analytics",
    subtitle: "Measurement and experimentation at scale",
    visual: "network",
    caption: "Illustrative network of coordinated activity",
    summary:
      "At Meta I worked on spam, misinformation and election integrity. My teams studied coordinated behaviour and measured the quality of review systems.",
    points: [
      "Designed experiments and applied causal inference to assess interventions.",
      "Built measurement systems spanning billions of rows of data.",
    ],
    links: [],
  },
  {
    id: "memorability",
    affiliation: "MSc Computing & Data Analytics, DCU",
    title: "Computer vision",
    subtitle: "Face detection and video memorability",
    visual: "vision",
    caption: "Illustrative face detection and memorability score",
    summary:
      "For the MediaEval memorability task, I tested whether detecting a face improves predictions of what viewers remember.",
    points: [
      "Extracted face counts, size and position alongside image, video and caption features from 10,000 clips.",
      "Compared short- and long-term predictions using Spearman rank correlation.",
    ],
    links: [
      { label: "Read the paper (PDF)", href: site.links.cvPaper },
      { label: "Emotion recognition", href: "https://github.com/kevincallan/emotion_recognition" },
    ],
  },
];
