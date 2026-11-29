import Link from "next/link";

const workflow = [
  { title: "Build a reusable form", description: "Create a no-code template with questions, supported answer types, required fields, attachments, scoring and approval rules." },
  { title: "Share or assign it", description: "Share a secure public link for an external request, or link an evaluation form to an asset type or category and its inspection frequency." },
  { title: "Submit and keep the record", description: "Each submission becomes a Form Request with answers, a status, a result where configured, the submitter and its approval history." },
  { title: "Review and approve", description: "Named users or a user group can review in Senshost. A form can also be configured without an approval step." },
  { title: "Complete or follow up", description: "Record the outcome; approved external permits can be sent as generated PDFs, while a failed evaluation can optionally create corrective work." },
];

const requestPath = [
  "Permits to work: hot work, working at height, confined space and electrical isolation",
  "Permits to move equipment, furniture or goods into or out of a building",
  "Contractor and visitor access requests",
  "Asset and equipment inspections: fire extinguishers, lifts, HVAC and generators",
  "Safety, cleanliness and compliance checklists",
  "Handover and snag checklists",
  "Tenant or occupant service requests and approvals",
];

const benefits = [
  "Replace paper and scattered email chains with one traceable digital process.",
  "Build reusable forms without a developer.",
  "Make approval ownership and outcomes clear.",
  "Give applicants an immediate ticket number and acknowledgement.",
  "Generate a permit PDF from an approved request.",
  "Connect failed checks to corrective work when configured.",
  "Keep answers, evidence, comments, decisions and timestamps in request history.",
  "Complete forms from a phone or tablet on site.",
];

const faqs = [
  { question: "Can we build our own forms?", answer: "Yes. Create reusable forms without code, with your own questions, supported answer types, required items, attachments and approval or scoring rules." },
  { question: "Do external applicants need a Senshost account?", answer: "No. Applicants can use a secure public link, enter their name, company and email, and submit without logging in." },
  { question: "What does an applicant receive?", answer: "They receive a ticket number and acknowledgement email after submission. Approval or rejection is sent by email; an approved permit request can include a generated PDF with the request details and answers." },
  { question: "Who can approve a request?", answer: "A form can route approval to named users or a user group, or be configured without approval." },
  { question: "Can a question require an attachment?", answer: "Yes. An attachment can be required on an individual question. Answers can also retain their comments and attached evidence." },
  { question: "Can a failed evaluation create a work order?", answer: "Yes. A corrective work order can be created after a failed result when that option is configured for the form." },
  { question: "How are public links protected from spam?", answer: "External requests include rate limiting and honeypot protection, with CAPTCHA available as an option." },
  { question: "Can a rejected request be corrected?", answer: "Yes. The requester can correct and resubmit it. Its history retains answers, comments, attachments, timestamps and the approver." },
];

export function FormsRequestsWorkflow() {
  return <ol className="forms-workflow">
    {workflow.map((step, index) => <li key={step.title}>
      <span>0{index + 1}</span>
      <div><h3>{step.title}</h3><p>{step.description}</p></div>
    </li>)}
  </ol>;
}

export function FormsRequestsSections() {
  return <>
    <section className="forms-building-blocks" aria-labelledby="forms-building-blocks-title">
      <div className="forms-section-heading">
        <span className="eyebrow">ONE TEMPLATE / MANY SUBMISSIONS</span>
        <h2 id="forms-building-blocks-title">A form sets the process.<br/>A request keeps the record.</h2>
      </div>
      <div className="forms-block-grid">
        <article><span>01 / FORM</span><h3>Reusable template</h3><p>Build a title, description and question list without code. Configure supported answer types, required questions, scoring and approval rules once for repeat use.</p></article>
        <article><span>02 / FORM REQUEST</span><h3>One submitted instance</h3><p>Every submission is its own Form Request: answers, status, result where configured, submitter and approver, with comments, attachments and timestamps retained in its history.</p></article>
      </div>
    </section>

    <section className="forms-external" id="external-requests" aria-labelledby="forms-external-title">
      <div className="forms-external-copy">
        <span className="eyebrow">EXTERNAL REQUESTS / NO APPLICANT LOGIN</span>
        <h2 id="forms-external-title">A secure link in.<br/>A clear record out.</h2>
        <p>Share a secure public link to a request form. The applicant provides their name, company and email, submits without a Senshost login and immediately receives a ticket number and acknowledgement email.</p>
        <p>Approvers review in Senshost. Approval sends an email with a generated permit PDF containing the request details and answers; rejection sends a rejection email. Tickets can be searched by number.</p>
        <small>Rate limiting and honeypot protection are built in. CAPTCHA is optional. Permit PDFs are generated from the request; no regulatory-standard certification or digital signature is implied.</small>
      </div>
      <ol className="forms-email-steps">
        <li><span>01</span><div><b>Applicant submits</b><small>Name · company · email · answers</small></div></li>
        <li><span>02</span><div><b>Ticket and acknowledgement</b><small>Immediate confirmation by email</small></div></li>
        <li><span>03</span><div><b>Approver reviews in Senshost</b><small>Request details and answers in context</small></div></li>
        <li><span>04</span><div><b>Approval or rejection</b><small>Outcome email; approved permit includes a generated PDF</small></div></li>
      </ol>
    </section>

    <section className="forms-lifecycle" aria-labelledby="forms-lifecycle-title">
      <div className="forms-section-heading">
        <span className="eyebrow">REQUEST HISTORY / CLEAR STATUS</span>
        <h2 id="forms-lifecycle-title">Keep every step connected.</h2>
        <p>Each request carries its answers, comments, attachments, timestamps and approver through the process.</p>
      </div>
      <div className="forms-status-flow" aria-label="Form Request lifecycle">
        <span>Ongoing</span><i>→</i><span>Pending Approval</span><i>→</i><span>Completed <small>or</small> Rejected</span>
      </div>
      <p className="forms-resubmit">A rejected request can be corrected and resubmitted; the request history remains available.</p>
    </section>

    <section className="forms-types" aria-labelledby="forms-types-title">
      <div className="forms-section-heading">
        <span className="eyebrow">TWO FORM TYPES / DIFFERENT PURPOSES</span>
        <h2 id="forms-types-title">Route a request.<br/>Or evaluate a condition.</h2>
      </div>
      <div className="forms-type-grid">
        <article className="forms-type-card forms-type-request">
          <span>01 / REQUEST FORM</span><h3>Collect an application and its decision.</h3>
          <p>Use it for permits, access, moves or service requests. Capture answers, select approval by named users or a group—or no approval—and keep the decision with its Form Request.</p>
          <b>Example: permit to work</b>
        </article>
        <article className="forms-type-card forms-type-evaluation">
          <span>02 / EVALUATION FORM</span><h3>Check something against a scored checklist.</h3>
          <p>Use configurable answer types, required questions, weights and a pass percentage to calculate Pass or Fail. Link the form to an asset type or category, set inspection frequency and due dates, and optionally create corrective work after a failure.</p>
          <b>Example: asset inspection</b>
        </article>
      </div>
      <div className="forms-asset-note"><p>Forms power Senshost Asset Inspection: inspection checks an asset’s condition; Asset Auditing verifies the asset is present and where it was found.</p><div><Link href="/solutions/asset-inspection">Asset Inspection <span>↗</span></Link><Link href="/solutions/asset-auditing">Asset Auditing <span>↗</span></Link><Link href="/solutions/work-order-management">Work Order Management <span>↗</span></Link></div></div>
    </section>

    <section className="forms-use-cases" aria-labelledby="forms-use-cases-title">
      <div className="forms-section-heading">
        <span className="eyebrow">A FORM FOR THE WORK AT HAND</span>
        <h2 id="forms-use-cases-title">What can you put<br/>into a workflow?</h2>
      </div>
      <div className="forms-use-grid">{requestPath.map((item, index) => <article key={item}><span>0{index + 1}</span><p>{item}</p><i aria-hidden="true">↗</i></article>)}</div>
    </section>

    <section className="forms-benefits" aria-labelledby="forms-benefits-title">
      <div className="forms-section-heading">
        <span className="eyebrow">BUILT AROUND ACCOUNTABLE WORK</span>
        <h2 id="forms-benefits-title">Less chasing.<br/>A better trail.</h2>
      </div>
      <div className="forms-benefit-grid">{benefits.map((benefit, index) => <article key={benefit}><span>0{index + 1}</span><p>{benefit}</p></article>)}</div>
    </section>

    <section className="forms-faq" aria-labelledby="forms-faq-title">
      <div className="forms-section-heading"><span className="eyebrow">STRAIGHTFORWARD ANSWERS</span><h2 id="forms-faq-title">Frequently asked questions.</h2></div>
      <div className="forms-faq-list">{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
    </section>
  </>;
}
