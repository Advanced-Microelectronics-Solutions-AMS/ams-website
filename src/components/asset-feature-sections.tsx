import Link from "next/link";
import { assetFeatureContent } from "@/data/asset-features";

export function AssetFeatureSections({ slug }: { slug: string }) {
  const content = assetFeatureContent[slug];
  if (!content) return null;
  const isAudit = slug === "asset-auditing";
  return <>
    <section className="asset-benefits">
      <div className="asset-feature-heading">
        <span className="eyebrow">{isAudit ? "A MORE ACCOUNTABLE AUDIT" : "CONSISTENT CHECKS, CLEAR FOLLOW-THROUGH"}</span>
        <h2>{isAudit ? "A clearer record of what was found." : "Evidence and action, together."}</h2>
      </div>
      <div className="asset-benefit-grid">
        {content.benefits.map((benefit, index) => <article key={benefit}>
          <span>0{index + 1}</span><p>{benefit}</p>
        </article>)}
      </div>
    </section>
    {content.distinction && <section className="asset-distinction">
      <span className="eyebrow">TWO COMPLEMENTARY VIEWS</span>
      <p>{content.distinction}</p>
      <div className="asset-feature-links">
        <Link href={isAudit ? "/solutions/asset-inspection" : "/solutions/asset-auditing"}>
          {isAudit ? "Explore Asset Inspection" : "Explore Asset Auditing"} <span>↗</span>
        </Link>
        <Link href="/solutions/asset-management#asset-qr-identification">Explore QR asset identification <span>↗</span></Link>
        {!isAudit && <Link href="/solutions/work-order-management">Explore work order management <span>↗</span></Link>}
        {!isAudit && <Link href="/solutions/forms-and-requests">Explore Forms &amp; Requests <span>↗</span></Link>}
      </div>
    </section>}
    <section className="asset-faq" aria-labelledby="asset-faq-title">
      <div className="asset-feature-heading">
        <span className="eyebrow">STRAIGHTFORWARD ANSWERS</span>
        <h2 id="asset-faq-title">Frequently asked questions.</h2>
      </div>
      <div className="asset-faq-list">
        {content.faqs.map(({ question, answer }) => <details key={question}>
          <summary>{question}<span aria-hidden="true">+</span></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
  </>;
}

export function AssetManagementToolkit() {
  const cards = [
    { id: "asset-auditing", number: "01", title: "Asset Auditing", text: "Verify physical presence and where each asset was found, with scheduled QR audits and a traceable result." },
    { id: "asset-inspection", number: "02", title: "Asset Inspection", text: "Check asset condition with configurable digital forms, recorded evidence and scored results." },
    { id: "asset-qr-identification", number: "03", title: "QR identification", text: "Use QR identification to open the relevant asset record and support on-site verification.", anchor: true },
    { id: "preventive-maintenance", number: "04", title: "Maintenance", text: "Connect asset records with planned servicing and maintenance history." },
    { id: "forms-and-requests", number: "05", title: "Forms & Requests", text: "Build reusable forms, route approvals and collect external requests for permits, inspections and service." }
  ];
  return <section className="asset-toolkit" aria-labelledby="asset-toolkit-title">
    <div className="asset-toolkit-heading">
      <span className="eyebrow">FACILITY MANAGEMENT / FIELD WORK</span>
      <h2 id="asset-toolkit-title">Know what you have.<br/>Check it. Care for it.</h2>
      <p>Asset auditing verifies presence and location; asset inspection checks condition. QR identification and maintenance connect those activities to the asset record and lifecycle.</p>
    </div>
    <div className="asset-toolkit-grid">
      {cards.map((card) => <Link id={card.anchor ? card.id : undefined} key={card.id} href={card.anchor ? "#asset-qr-identification" : `/solutions/${card.id}`} className="asset-toolkit-card">
        <span>{card.number} / SENSHOST</span><h3>{card.title}</h3><p>{card.text}</p><b>{card.anchor ? "QR asset identification" : `Explore ${card.title}`} <i>↗</i></b>
      </Link>)}
    </div>
  </section>;
}
