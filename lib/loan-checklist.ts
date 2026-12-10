// The construction-loan checklist: shown on /building-with-a-construction-loan/ and printed into
// public/downloads/construction-loan-checklist.pdf. General: each bank sets its own list.
export const loanChecklist = [
  {
    group: "You and the plot",
    items: [
      "Title deed or lease for the plot, in your name",
      "National ID and KRA PIN",
      "Proof of income: pay slips or business accounts, and bank statements",
    ],
  },
  {
    group: "Drawings and approvals",
    items: [
      "Approved architectural drawings",
      "Structural drawings by an engineer",
      "County building approval",
      "NEMA approval of the environmental assessment, or a letter saying it is not needed",
    ],
  },
  {
    group: "Cost",
    items: [
      "Priced bill of quantities, signed (some banks want it from an independent quantity surveyor)",
      "Fixed-price building contract between you and the contractor",
      "Programme showing when each stage will be finished",
    ],
  },
  {
    group: "The contractor",
    items: [
      "Current NCA registration certificate in the right category",
      "Contractor's all-risk insurance, with the bank's interest noted on it",
      "Performance bond, if your bank asks for one",
      "Company profile and the name of the person supervising the site",
    ],
  },
];

export const bankQuestions = [
  "How much of the construction cost will you lend, and must I already own the plot?",
  "Who must prepare the bill of quantities?",
  "In how many stages is the money released, and who inspects or certifies each stage?",
  "Do you need a performance bond from the contractor, and for how much?",
  "Do I pay only interest while building, and when do full repayments start?",
  "What are the fees: arrangement, valuation, legal and insurance?",
];
