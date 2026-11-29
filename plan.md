# AMS Corporate Website — Proposed Implementation Plan

## Approved feature-page extension (current work)
The existing AMS/Senshost corporate site is already implemented in `/home/ubuntu/amswebsite` as a Next.js 16 static-export website and is published at `https://amswebsite-jbxhtrdj.manus.space`. This extension does not create or replace the corporate site. It adds separate static Senshost solution pages at `/solutions/asset-auditing` and `/solutions/asset-inspection`, expands the typed solution catalog and shared page template, and adds feature cards and an explicit comparison to `/solutions/asset-management`. The page content and visual treatment reuse the existing architectural data-atlas design system and shared navigation, breadcrumbs, footer and demo CTA.

Asset Auditing presents scheduled, filterable, trackable sessions; matching-count review; handler and planned start; actual start-time recording; room/level-first mobile QR verification; auditor and timestamp; duplicate-scan protection; found-location remarks without automatic changes to registered location; and completion percentage/missing count with unscanned assets marked Missing. Asset Inspection presents configurable per-asset forms, answer types, required and weighted items, attachments, type/category assignment, mobile completion and saved progress, answer-level comments/evidence, optional approval and reasoned rejection/return, configured pass-percentage scoring, optional corrective work-order creation, and recurring frequency with per-asset due dates. The pages state that auditing verifies presence/location while inspection checks condition, and link to asset management, QR identification, each other and relevant work-order content. Bluetooth location detection is not represented as available; if referenced, it is explicitly labelled on the roadmap. No separate permit-to-work page exists; external request forms are described only as part of the same forms platform.

Prepare the requested 25-word tagline, exactly 60-word blurb and three LinkedIn-style posts per feature in `content/asset-management-feature-copy.md`, together with route-specific SEO titles (maximum 60 characters), descriptions (maximum 155 characters), target keywords and internal-link targets. Update the route manifest and keep static SEO metadata aligned with the feature content. Build and review only; `auto_publish` remains false, and no publication may occur until the user approves the draft.

## Scope
Create a new managed, responsive AMS corporate website because no existing AMS codebase is attached to this session. Include a compelling company homepage and the 11 Senshost product/solution pages specified in the earlier brief, a shared global navigation with a two-category Solutions mega-menu, consistent footer and breadcrumbs, contextual related-solution links, and enquiry/demo conversion paths. Make AMS's user-confirmed competitive differentiator central: live IoT monitoring is integrated with facility-management workflows, so a power issue or another configured asset/equipment condition can automatically generate a breakdown report or maintenance work order; integrated AI assistance provides role-relevant, real-time facility intelligence and forecasting for executives, managers and technicians. Use the uploaded Senshost Facility Asset Management brochure as the product source of truth for brochure-backed functions, and the earlier pasted brief as the page content and IA specification; treat the user's added integration and AI statements as AMS-confirmed product direction. Extract and reuse suitable original brochure visuals—including actual Senshost screenshots, diagrams, photographs, product illustrations and logos—where they remain legible and appropriate at web sizes; preserve their intended meaning and credit/context. Do not represent illustrative brochure diagrams or newly drawn dashboard mockups as screenshots of the live Senshost platform. Do not add unconfirmed sensors, integrations, AI actions, forecast accuracy, or performance outcomes. The technology partners section should only use supported supplied marks/assets or be omitted until confirmed.

## Design direction
**Possible styles (tail probabilities):** Neo-industrial editorial — 0.07; Architectural data atlas — 0.05; Luminous operations console — 0.08. **Selected: Architectural data atlas.**

- **Design Movement:** Architectural editorial meets enterprise instrumentation, with the restrained confidence of high-end industrial design.
- **Core Principles:** Clarity before spectacle; information feels spatially organized; motion explains system relationships; polished detail without sacrificing performance or readability.
- **Color Philosophy:** Use midnight navy (#07111F) and deep blue surfaces as a calm technical foundation; electric cyan (#16C8E8) signals live data and connection; intelligent blue (#3678F6) marks action; generous white/light-neutral surfaces provide contrast and enterprise legibility. Use color semantically, not as decoration.
- **Layout Paradigm:** Editorial, asymmetrical, section-by-section compositions with oversized typographic statements balanced by diagrams, interface mockups, and controlled whitespace. Distinctive page compositions within a consistent navigation and type system.
- **Signature Elements:** Fine cyan connection paths and node points; stacked architectural panels and layered data cards; an abstract AMS signal-mark motif used as a subtle section anchor.
- **Interaction Philosophy:** Interfaces should reveal relationships and state. Use useful hover/focus feedback, accessible menus, reduced-motion-aware transitions, and direct CTAs; never hide core information behind animation.
- **Animation:** Restrained entrance and diagram motion; slow ambient movement only in hero backdrops; animate data paths and process stages sparingly; honor `prefers-reduced-motion`; avoid heavy always-running 3D scenes.
- **Typography System:** Space Grotesk for display/headings and Inter for body/UI, with fluid responsive sizing, compact editorial headings, readable line lengths and strong contrast.
- **Brand Essence:** AMS makes complex facilities more observable and manageable by connecting assets, people, maintenance and infrastructure through Senshost; precise, intelligent, dependable.
- **Brand Voice:** Confident, specific, operationally literate; outcomes over empty superlatives. Example: “Intelligence behind every infrastructure.” “Know what is happening across your facility—and what needs attention.”
- **Wordmark & Logo:** Preserve the supplied official AMS/Senshost marks if present in the brochure or project. Otherwise use a clean text wordmark with a custom abstract signal/connected-node symbol, clearly treated as a website concept—not an official replacement logo.
- **Signature Brand Color:** Electric Cyan #16C8E8.

## Implementation approach
The managed project was initialized as a flexible, empty workspace with no framework or packages. Implement a Next.js App Router site in TypeScript with static export (`output: "export"`) so each route's real page content and unique metadata are present in initial HTML without requiring an application server or database. Use `generateStaticParams` for all 11 solution routes. Run the preview server through the managed runtime on port 3000; configure the clean publish build to install the pinned pnpm dependencies and emit `out/` as static output. Keep managed server/database/Redis features disabled. First inspect and extract the brochure's original images/screenshots/diagrams, optimize selected assets, and keep real product captures distinct from conceptual artwork. Use a shared typed data model for all 11 product pages and reusable components for navigation, hero, challenge, solution/dashboard showcase, capabilities, workflow, industry use cases, benefits, related solutions and final CTA. Add a homepage that introduces AMS, the Senshost ecosystem, priority applications, monitoring/CMMS capabilities, and a clear product-demo path. Implement mobile navigation and a keyboard-accessible mega-menu. Use custom lightweight SVG/CSS diagrams for accurate workflows and data relationships; use clearly labelled illustrative dashboard visuals only where real brochure screenshots are unavailable or too low-resolution. Optimize assets and lazy-load below-the-fold visuals.

### Integrated monitoring + maintenance + AI story
Present Senshost as one operational loop rather than separate monitoring and CMMS modules: connected power, water, environment, vibration or other configured equipment signals → configured threshold/event detection → linked breakdown report or work order → administrator/manager review and technician assignment → on-site investigation and documented resolution → asset/service history and operational intelligence. The user's AMS direction authorizes describing automatic breakdown/work-order generation for configured monitoring events. Make clear that specific trigger rules, notification routing and available sensors depend on the deployment. This story should be a prominent homepage proof point and a contextual connective thread on the IoT overview, monitoring solution pages, breakdown page, work-order page and preventive-maintenance page.

Show the requested integrated AI assistance through three distinct views: executive intelligence summarizes portfolio/facility conditions, trends and forecast-oriented planning signals; manager intelligence surfaces live exceptions, maintenance status/backlogs and coordination priorities; technician assistance presents relevant assigned work and the asset/event context needed in the field. Keep AI outputs framed as decision support and forecasts, not guarantees or autonomous decisions. State or imply that forecast quality depends on available data, equipment coverage and configured models; do not invent confidence levels, autonomous dispatch, savings, downtime-reduction percentages or predictive accuracy. This restrained framing is supported by published facilities-maintenance research noting that building data is varied and often sparse, and that building-specific context and longer evaluation periods affect predictive-maintenance results [1]. Current facilities-AI guidance also identifies predictive maintenance, workflow automation and decision support as use cases, including portfolio planning and work-order processing [2].

Research informs the value proposition: integrated sensor/BAS events can be operationalized by CMMS rules as inspection flags or work orders, then linked to asset and maintenance history; automation requires configured thresholds and agreed response workflows [3]. Emphasize the defensible customer outcomes—fewer handoffs between an alarm and maintenance action, one connected record, clearer ownership, faster awareness, and better-informed planning—without attaching unsupported numerical performance claims. The source evidence supports the workflow concept, not unverified AMS-specific results.

Implement the 11 routes exactly as specified: `/solutions/asset-management`, `/solutions/breakdown-incident-management`, `/solutions/work-order-management`, `/solutions/preventive-maintenance`, `/solutions/worker-attendance`, `/solutions/indoor-asset-tracking`, `/solutions/iot-monitoring`, `/solutions/power-monitoring`, `/solutions/environment-monitoring`, `/solutions/water-monitoring`, and `/solutions/vibration-monitoring`. Each route gets page-specific SEO title/description/canonical URL, one relevant H1, structured headings, alt text, internal links, and applicable structured data.

Build a contact/demo form that captures Full Name, Organization, Work Email, Contact Number, Industry, Product of Interest (preselected from the CTA/page), and Project Requirements. Do not fake successful delivery: isolate form submission behind a documented endpoint adapter and show success only after a real successful response. If no enquiry endpoint is configured, show a clear setup/disabled state and document the required endpoint; never imply a message was sent.

Product claims will be constrained to the brief and brochure. In particular, indoor location precision/technology, water-quality parameters, hardware-specific power ratings, facial attendance assurance, and other deployment-dependent capabilities will be described as conditional on compatible hardware/configuration. Mark demo telemetry values as illustrative. Do not make unsupported ROI, uptime, predictive, compliance, or performance guarantees.

## Proposed project structure
The initialized workspace is empty; use this concrete Next.js structure:
- `app/`: root layout, home page, static `/solutions/[slug]` pages, contact page, sitemap/robots and per-route metadata.
- `components/site/`: header, desktop/mobile navigation, accessible mega-menu, footer, breadcrumbs, conversion CTA and contact form.
- `components/solutions/`: shared narrative sections, brochure screenshot panels, product-specific hero artwork, dashboards, workflow/SVG diagrams, ecosystem links.
- `data/solutions.ts`: typed content for all 11 solutions, workflows, industries, related modules and menu descriptions.
- `lib/`: URL/SEO helpers, enquiry endpoint adapter and reduced-motion/accessibility utilities.
- `public/images/brochure/`: selected optimized original Senshost screenshots and brochure visuals; `public/images/` for logos and generated/illustrative artwork.
- `public/manus-routes.json`: all indexable site routes; root `sitemap.ts`/`robots.ts` for search crawlers.
- Root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `next.config.ts`, `tsconfig.json`, `app.config.ts`, `plan.md` and `TODO.md`.

The static contact form captures the requested fields and product preselection. It only submits when a real endpoint is configured; otherwise its disabled/setup state is clear and no success is fabricated.

### Site / solution hierarchy
```text
AMS corporate site
├── Home
├── Solutions (mega-menu)
│   ├── Facility Management
│   │   ├── Asset Management
│   │   ├── Breakdown & Incident Management
│   │   ├── Work Order Management
│   │   ├── Preventive Maintenance
│   │   ├── Worker Attendance
│   │   └── Indoor Asset Tracking
│   └── IoT Monitoring
│       ├── IoT Solutions Overview
│       ├── Power Monitoring
│       ├── Environment Monitoring
│       ├── Water Monitoring
│       └── Vibration Monitoring
├── About AMS / Senshost ecosystem (homepage sections; standalone pages only if approved scope requires them)
└── Request a Demo / Contact
```

Each solution detail page follows a shared narrative: Product Hero → Operational Challenge → Senshost Solution → Capabilities → How It Works → Business Benefits → Relevant Applications → “Works Better Together” related modules → Product-specific Demo CTA. Relevant pages also show how monitoring signals connect to breakdown/work-order execution and role-based AI intelligence, without forcing the same panel onto pages where it is not relevant. Its content and artwork are unique, while navigation, typography, spacing, accessibility and footer remain consistent.

### Source structure (adapted to the initialized starter)
```text
project-root/
├── public/
│   ├── brand/                 # supplied AMS/Senshost marks when usable
│   ├── brochure/              # selected, optimized original brochure visuals/screens
│   └── manus-routes.json      # every implemented public page route
├── src/ (or starter equivalent)
│   ├── app/                   # homepage, solution routes, shared layouts, metadata
│   ├── components/
│   │   ├── site/              # header, mega-menu, mobile nav, footer, breadcrumbs
│   │   └── solutions/         # shared sections, workflows, diagrams, dashboard panels
│   ├── data/solutions/        # typed solution content, industries, related links
│   └── lib/                   # SEO/URL helpers, form endpoint adapter, motion utilities
├── plan.md
└── TODO.md
```

## Material constraints
The brief describes development in an existing AMS website, but no website project or homepage brand-reference file is attached/available in this session. Therefore this proposal is for a new managed project, and cannot exactly preserve undocumented existing site details. The PDF brochure is available and its selected system visuals will be reused wherever suitable; visual elements that are not actual screenshots will retain their conceptual/illustrative status. AMS has confirmed integrated monitoring-to-maintenance workflows and AI assistance/forecasting as differentiators, but detailed model behavior, trigger configuration, data requirements, and quantified outcomes must not be invented. No enquiry endpoint has been supplied; form delivery must remain explicitly unconfigured until an endpoint is provided. Avoid claiming publication until a successful publish is confirmed.

## Research sources
[1]: https://pmc.ncbi.nlm.nih.gov/articles/PMC7913483/ "Predictive Maintenance in Building Facilities: A Machine Learning-Based Approach"
[2]: https://www.ibm.com/think/topics/ai-in-facilities-management "What Is AI in Facilities Management"
[3]: https://www.johnsoncontrols.com/building-insights/thought-leadership/cmms "CMMS for Building Operations and Predictive Maintenance"


## Approved feature-page extension — Forms & Requests and company branding
The current request adds a Senshost Facility Management feature page at `/solutions/forms-and-requests`, rather than replacing the corporate website. Keep the existing Next.js App Router/static-export architecture and extend the typed solution catalog, shared solution renderer, navigation, home solution listing, sitemap and public route manifest. Add a feature-specific content component in `src/components/forms-requests-sections.tsx` for the form/request distinction, applicant workflow, request lifecycle, use cases, benefits and FAQ; reuse the existing shared hero, capability rows, breadcrumbs, related-solution cards, contact CTA and design tokens. Add a Forms & Requests card to the Asset Management/Facility Management toolkit. Cross-link Asset Inspection, Asset Auditing and Work Order Management; explicitly state that Forms power Asset Inspection, inspection checks condition and asset auditing verifies presence and location.

The page treats Forms as reusable no-code templates and each Form Request as one submission with answers, status, result where configured, submitter and approver. It distinguishes Request forms (applications and approvals) from Evaluation forms (checklist assessment and scoring). Cover text, Yes/No, Pass/Fail and choice answers; required questions and per-question required attachments; weighted scoring; approval by named users or groups, or no approval; configured pass percentage and automatic Pass/Fail; optional corrective work order after a failure; form-to-asset-type/category links; inspection frequency and due dates. Show the lifecycle Ongoing → Pending Approval → Completed or Rejected, with corrected rejected requests resubmittable and answers, comments, attachments, timestamps and approver preserved in request history. Explain external no-login requests by secure public link, applicant name/company/email, immediate ticket number and acknowledgement email, approver review in Senshost, outcome email, approved permit PDF containing request details and answers, searchable ticket number and built-in rate limiting/honeypot with optional CAPTCHA. Avoid claims of digital signatures, SMS, regulatory certification, pricing, integrations, customers, statistics or legal compliance.

Present the requested use cases: permits to work (hot work, working at height, confined space, electrical isolation), permits to move, contractor/visitor access, asset/equipment inspections (fire extinguishers, lifts, HVAC, generators), safety/cleanliness/compliance checklists, handover/snags and tenant/occupant service requests. Include the workflow, Request-versus-Evaluation comparison, benefits, FAQ, and demo/contact CTA. Add SEO title and description within the brief’s character limits and all six requested keywords. Create a separate review copy file with a 25-word tagline, exactly 60-word blurb and three LinkedIn posts focused on distinct use cases.

Use `/home/ubuntu/upload/pasted_file_JjEera_image.png` as the official AMS mark: retain the supplied transparent original in project storage for the visible shared header/footer, replacing the website’s invented signal mark and text lockup. Use a faithful same-size navy-backed derivative only for the platform’s separate project-logo metadata so its white lettering remains legible outside the dark site chrome; preserve the existing project configuration structure. Do not alter or crop the supplied master. Keep Preview available for review, preserve `publishing.auto_publish: false`, checkpoint the reviewed changes, and do not publish before user approval.

### Project structure changes
- `src/data/solutions.ts`: add the typed Forms & Requests Facility Management entry with route SEO and related links; catalog remains the shared source for navigation, homepage cards and static generation.
- `src/components/forms-requests-sections.tsx`: render the feature-specific workflow details, request lifecycle and external submission handling, request/evaluation distinction, use-case grid, benefits, cross-links and FAQ.
- `src/components/solution-page.tsx`: integrate the feature-specific workflow/sections while retaining the common solution-page presentation.
- `src/components/site.tsx` and `src/app/globals.css`: show the supplied wordmark in the header/footer and style the new feature sections responsively.
- `src/components/asset-feature-sections.tsx`: add the Facility Management overview card and link Asset Inspection back to Forms & Requests.
- `public/manus-routes.json`, generated sitemap and `content/forms-and-requests-copy.md`: keep route metadata and promotional review copy synchronized with the feature.