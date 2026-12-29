import D from "./data";
const labels = [
  [
    "researchmate",
    "ResearchMate AI",
    "Research assistant",
    "Students can find papers, compare research gaps and export APA citations in one browser workspace.",
  ],
  [
    "fieldwork",
    "Fieldwork",
    "Education",
    "A guide that helps students choose a computing degree by comparing five roles in the same hospital.",
  ],
  [
    "omni-inbox",
    "Omni-Inbox",
    "Customer support · Prototype",
    "A shared queue that lets support teams assign conversations across five simulated channels.",
  ],
];
export const projects = D.cases.map((c, i) => {
  const [slug, name, type, description] = labels[i];
  return { ...c, slug, name, type, description };
});
