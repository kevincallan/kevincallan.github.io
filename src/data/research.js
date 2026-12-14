import { site } from "./site.js";

export const researchItems = [
  {
    type: "MSc dissertation",
    title: "Transcriptomic and Gene Network Target Prioritisation for Virtual Screening of Small-Molecule Modulators in Neurodegeneration",
    detail:
      "My dissertation received a distinction. I used Panomica to study five genes in human tissue and DataPype to screen compounds against the proteins they encode. The analysis gave different priorities for biological follow-up and chemical screening.",
    href: site.links.dissertation,
    hrefLabel: "Read the dissertation (PDF)",
    companion: { label: "Explore the interactive study", href: site.links.dissertationApp },
  },
  {
    type: "Talk",
    title: "Better Prompts & Better Evals",
    venue: "AI Tinkerers Dublin · November 2024",
    detail:
      "How I tested prompts for content moderation, code generation and biochemical research. I followed up with a demo in January 2026.",
    href: "https://dublin.aitinkerers.org/talks/rsvp_fMcKWUsjZY8",
    hrefLabel: "View the talk",
    companion: { label: "Meetup archive", href: "https://dublin.aitinkerers.org/" },
  },
  {
    type: "MSc research paper",
    title: "Building an Artificial Intelligence System to Detect Human Faces in Video & Predict Video Memorability",
    venue: "Dublin City University",
    detail:
      "I tested whether the presence of a face makes a clip more memorable using 10,000 short silent videos from MediaEval.",
    href: site.links.cvPaper,
    hrefLabel: "Read the paper (PDF)",
  },
  {
    type: "Benchmark dashboard",
    title: "DataPype screening benchmarks",
    venue: "DCU Molecular Design Group",
    detail:
      "An interactive comparison of how screening methods rank known active compounds against decoys for the EGFR protein.",
    href: "https://github.com/kevincallan/datapype-ui",
    hrefLabel: "View the dashboard code",
  },
];
