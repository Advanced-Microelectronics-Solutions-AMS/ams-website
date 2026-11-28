export type AssetFeatureStep = { title: string; description: string };
export type AssetFeatureContent = {
  valueProposition: string;
  steps: AssetFeatureStep[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  distinction?: string;
};

export const assetFeatureContent: Record<string, AssetFeatureContent> = {
  "asset-auditing": {
    valueProposition: "Verify which registered assets are physically present and where they were found—with a scheduled, accountable QR audit trail.",
    steps: [
      { title: "Define the scope", description: "Filter by item group, category, location, building, level, room, brand or vendor; review the matching asset count before scheduling." },
      { title: "Schedule and assign", description: "Choose a planned start date and responsible handler. The audit begins in Scheduled status." },
      { title: "Start with a recorded time", description: "The handler or an authorised manager starts the session, recording its actual start time." },
      { title: "Work room by room", description: "Open the current level or room to see the remaining unaudited assets, with the current room shown first." },
      { title: "Scan and record", description: "Scan each asset’s QR code by phone. Senshost records the auditor and timestamp; repeat scans do not count the same asset twice." },
      { title: "Log location exceptions", description: "Record where an asset was found and add a remark. The finding is saved to the audit without automatically changing the registered location." },
      { title: "Complete with clear results", description: "Review the completion percentage and missing count. Assets not scanned are marked Missing when the audit is completed." }
    ],
    benefits: [
      "Improve asset register accuracy and identify records that need attention.",
      "Guide mobile QR verification room by room, with remaining assets in view.",
      "Keep an accountable record of who verified each asset and when.",
      "Review audit completion, missing counts and per-asset audit history.",
      "See the last audit date and auditing user on each asset record.",
      "Share in-progress audit work among authorised team members."
    ],
    faqs: [
      { question: "Can multiple people audit at once?", answer: "Yes. Anyone authorised to audit assets can verify them in an in-progress session." },
      { question: "What if an asset is in a different room?", answer: "Record where it was found and add a remark. The finding is logged with the audit; the registered location is not changed automatically." },
      { question: "What happens to assets that are not scanned?", answer: "When the audit is completed, unscanned assets are marked Missing and included in the missing count." },
      { question: "Do auditors need special hardware?", answer: "No. A phone with a camera can scan asset QR codes." },
      { question: "Can we audit only part of our estate?", answer: "Yes. Filter the asset scope by location, building, level, room, category, brand, vendor and other available fields." }
    ],
    distinction: "Auditing verifies that an asset is present and records where it was found. Inspection checks the asset’s condition. Use both when you need a view of presence and location as well as condition."
  },
  "asset-inspection": {
    valueProposition: "Check each asset’s condition with a configurable digital checklist, evidence, scored results and an optional route to corrective work.",
    steps: [
      { title: "Build the checklist", description: "Create per-asset forms with text, Yes/No, Pass/Fail or choice answers. Set required items, weighted scoring and required attachments." },
      { title: "Assign forms to assets", description: "Apply an inspection form by asset type or category so the relevant checklist is available for matching assets." },
      { title: "Inspect on site", description: "Open an asset and run its inspection from a phone or tablet. Save progress while work is underway." },
      { title: "Record answers and evidence", description: "Add comments, photos or files to individual answers, with attachment requirements set by the form." },
      { title: "Use optional approval", description: "Route a submitted inspection to designated approvers when required. They can approve or reject with a reason; rejected forms return for correction." },
      { title: "Review the scored result", description: "Senshost compares the inspection score with the configured pass percentage and marks the result Pass or Fail." },
      { title: "Raise corrective work", description: "When configured, a failed inspection can automatically create a corrective work order." },
      { title: "Plan the next inspection", description: "Set a recurring frequency and calculate the next due date for each asset." }
    ],
    benefits: [
      "Standardise checks with a consistent form for each relevant asset type or category.",
      "Use required fields and weighted scoring for configured, repeatable results.",
      "Keep answer-level comments, photos, files, inspector and approval records together.",
      "Return rejected inspections for correction with the approver’s reason recorded.",
      "Connect a failed check to corrective work when the form is configured to do so.",
      "Track inspection history and per-asset next due dates for recurring checks."
    ],
    faqs: [
      { question: "Can we design our own checklists?", answer: "Yes. Build forms with your own items, supported answer types, weights and required fields." },
      { question: "Can inspectors attach photos or files?", answer: "Yes. Comments, photos and files can be added to individual answers, and a form can require an attachment." },
      { question: "Is approval mandatory?", answer: "No. Approval is optional and can be configured for a form. Approvers can approve or reject with a reason." },
      { question: "What happens when an inspection fails?", answer: "The result is marked Fail. A corrective work order can be created automatically if that option is configured." },
      { question: "Can inspections repeat on a schedule?", answer: "Yes. Set an inspection frequency; Senshost calculates the next due date for each asset." },
      { question: "Do inspectors need special hardware?", answer: "No. A phone or tablet is enough to complete an inspection." }
    ],
    distinction: "Inspection checks an asset’s condition. Auditing verifies that an asset is physically present and records where it was found. Use both when you need a view of condition as well as presence and location."
  }
};
