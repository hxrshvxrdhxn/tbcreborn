// Industry landing pages for TBC's core buyers. Plain data so the page component, sitemap
// and llms.txt read from one source. Every statement here describes how we work or the
// problems these businesses commonly have; no client results are claimed.

export type IndustryProcess = { name: string; symptom: string; fix: string };
export type Industry = {
  slug: string;
  name: string;
  title: string; // <title>, ≤ 60 chars
  description: string; // meta description, ≤ 160 chars
  headline: string;
  lead: string;
  processes: IndustryProcess[];
  faqs: { q: string; a: string }[];
  /** Questions a team in this industry could ask its own company brain. */
  questions?: string[];
  /** Which illustration the hero uses. */
  scene?: "factory" | "distribution";
};

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    title: "Software for Manufacturers in Delhi NCR | TBC",
    description:
      "We find the process that slows your factory down, from quotes to dispatch and stock, and turn it into software we build, run and maintain.",
    headline: "Software for manufacturers, built around how your factory actually runs.",
    lead:
      "Quotes that wait on one estimator. Dispatch planned over WhatsApp. Stock figures nobody fully trusts. We start with the process that costs you most, learn it on the shop floor, and turn it into software your team will use.",
    processes: [
      { name: "Quotations and proposals", symptom: "Each quote takes days and depends on one senior person who knows the costing.", fix: "Costing rules written down once, rates kept current, and a quote drafted in minutes for a person to check." },
      { name: "Order to dispatch", symptom: "Nobody can say where an order is without phone calls to stores, production and transport.", fix: "One board showing every order from confirmation to invoice, updated as work happens." },
      { name: "Stock and reorder", symptom: "Material runs out mid-batch, while other items sit for months.", fix: "Reorder points per item from actual usage and supplier lead times, watched every day." },
      { name: "Batch traceability", symptom: "Finding which batch went to which customer takes a day of digging.", fix: "Raw material lots, production batches and dispatches linked at the time they happen." },
      { name: "Machine downtime", symptom: "Short stops are never recorded, so the biggest causes stay hidden.", fix: "Every stop logged with a reason in a few taps, summarised weekly for the plant head." },
      { name: "Reports for the MD", symptom: "The same five figures are typed into WhatsApp by hand every morning.", fix: "Those figures sent to your phone automatically, before nine." },
    ],
    faqs: [
      { q: "Do we have to replace our ERP or Tally?", a: "No. We usually build around what you already use and connect to it, so accounts keep working as they do today." },
      { q: "Where do LLMs fit in a factory?", a: "Reading documents such as purchase orders and drawings, answering questions from your own manuals, and drafting first versions. Prices, quantities and specifications always come from your rules, never from a model." },
      { q: "How long does a first project take?", a: "Most single-process projects go live in six to ten weeks, starting with a few days on your shop floor to learn how the work really runs." },
      { q: "Who looks after the software afterwards?", a: "We do. AMC and maintenance stay with us, so there is one team to call when your process changes." },
    ],
    questions: [
      "What did we last quote this customer for this item, and did we deliver on time?",
      "Which orders are running late this week, and why?",
      "Which raw materials will run out before the next purchase order arrives?",
      "What caused most of our machine downtime last month?",
    ],
  },
  {
    slug: "distribution",
    name: "Distribution and trading",
    title: "Software for Distributors in Delhi NCR | TBC",
    description:
      "Orders on WhatsApp, stock that does not match, late payments. We turn the process that costs your distribution business most into software we run.",
    headline: "Software for distributors who have outgrown WhatsApp and spreadsheets.",
    lead:
      "Orders arrive as voice notes and photos. The warehouse says 40, the system says 60. A few customers hold most of the overdue money. We fix one process at a time, starting with the one that costs you most.",
    processes: [
      { name: "Order capture", symptom: "Orders come in on WhatsApp and are retyped by hand, with mistakes in the typing.", fix: "Orders read from the chat into a draft that a person confirms, so nothing is typed twice." },
      { name: "Stock accuracy", symptom: "System stock and shelf stock drift apart until a promised order cannot ship.", fix: "Movements recorded where they happen, with cycle counts that show where the drift starts." },
      { name: "Price lists", symptom: "Sales uses three versions of the price list, and margins leak one order at a time.", fix: "One current price list with every change dated, used directly when quoting." },
      { name: "Receivables", symptom: "Everyone knows who pays late, but credit terms never change.", fix: "Promised and paid dates tracked per customer, with reminders and a weekly overdue view." },
      { name: "Field sales visits", symptom: "The day's visits exist only as an evening WhatsApp message.", fix: "A thirty-second check-in per shop with the order and a photo, so areas and trends are visible." },
      { name: "Expiry and batches", symptom: "Short-expiry stock is found too late to move it.", fix: "Expiry dates tracked per batch, with stock to move flagged weeks ahead." },
    ],
    faqs: [
      { q: "Can our customers keep ordering on WhatsApp?", a: "Yes. We keep the channel your customers like and remove the retyping behind it." },
      { q: "Will this work with Tally or our current billing?", a: "Yes. We connect to the accounting system you already use rather than replacing it." },
      { q: "How long does a first project take?", a: "Most single-process projects go live in six to ten weeks, starting with time in your office and warehouse." },
      { q: "Who looks after the software afterwards?", a: "We do. AMC and maintenance stay with us, so there is one team to call when things change." },
    ],
    questions: [
      "Which customers ordered less this month than last, and by how much?",
      "Who owes us money past 60 days, and what did they promise?",
      "What price did we give this retailer for this SKU last time?",
      "Which batches expire in the next 45 days?",
    ],
    scene: "distribution",
  },
  {
    slug: "packaging-printing",
    name: "Packaging and printing",
    title: "AI for Packaging and Printing Companies in NCR | TBC",
    description:
      "A private AI brain trained on your job cards, quotes and dispatch records. Quote faster, track every job and keep margins visible. Runs on your own server.",
    headline: "Your packaging business, answering its own questions.",
    lead:
      "Every quote depends on board grade, size, print colours and wastage that one estimator keeps in his head. Job status lives on the shop floor. We train a private AI model on your own job cards, quotes and dispatches so anyone can ask and get the answer with its source.",
    processes: [
      { name: "Quotations", symptom: "Each carton or label quote is costed by hand and waits for one person.", fix: "Past jobs and costing rules give a draft quote in minutes for the estimator to check." },
      { name: "Job tracking", symptom: "Customers call for status and the office calls the floor.", fix: "Every job's stage visible in one place, from artwork approval to dispatch." },
      { name: "Artwork approvals", symptom: "Approvals sit in email threads and reprints happen on old versions.", fix: "One record per artwork with the approved version and date." },
      { name: "Wastage", symptom: "Wastage is known only as a monthly total, never per job.", fix: "Wastage logged per job and machine, so the worst jobs stand out." },
      { name: "Repeat orders", symptom: "Repeat orders are re-quoted from scratch.", fix: "Last job's specs and rate pulled up instantly for a repeat." },
      { name: "MD reports", symptom: "Daily production and dispatch figures are typed into WhatsApp.", fix: "The figures sent to your phone automatically every morning." },
    ],
    faqs: [
      { q: "Does our data leave our premises?", a: "No. The model runs on your own server or a private cloud you control, and your data is never used to train anyone else's AI." },
      { q: "Do we need to replace Tally or our ERP?", a: "No. We read from what you already use." },
      { q: "Who sets prices, the AI?", a: "No. Prices come from your costing rules and past jobs. The AI finds and drafts; a person approves." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample data shaped like your business before you commit to anything." },
    ],
    questions: [
      "What rate did we give this brand for this carton size last time?",
      "Which jobs are waiting for artwork approval?",
      "Which jobs had the highest wastage this month?",
      "What did we dispatch yesterday, customer by customer?",
    ],
  },
  {
    slug: "engineering-fabrication",
    name: "Engineering and fabrication",
    title: "AI for Engineering and Fabrication Firms in NCR | TBC",
    description:
      "A private AI brain trained on your drawings, quotations and project files. Find past jobs, quote faster and keep know-how in the company. Runs on your server.",
    headline: "Twenty years of drawings and quotes, finally searchable.",
    lead:
      "The answer to \"have we built this before?\" sits in old drawings, quote files and one senior engineer's memory. We train a private AI model on your own project records so your whole team can find past jobs, specs and prices in seconds.",
    processes: [
      { name: "Enquiry to quote", symptom: "Every enquiry is costed from scratch, even when a similar job was done before.", fix: "Similar past jobs found in seconds, with their drawings, prices and margins." },
      { name: "Technical proposals", symptom: "Proposals are copied from old files and errors slip through.", fix: "Proposals assembled from approved sections and current rates." },
      { name: "Project status", symptom: "Nobody can say where a project stands without three phone calls.", fix: "Every project's stage, open issues and dispatch date in one view." },
      { name: "Spares and service", symptom: "Spares enquiries need someone to dig out the original drawing.", fix: "Install base, drawings and spares lists linked per customer." },
      { name: "Know-how", symptom: "Design rules live in one senior engineer's head.", fix: "Rules and lessons written down once and answered on demand." },
      { name: "Vendor and material rates", symptom: "Material rates are chased by phone for every quote.", fix: "Latest rates per vendor kept and used directly when costing." },
    ],
    faqs: [
      { q: "Can it read our old drawings and PDFs?", a: "Yes. Scanned and digital documents are read and indexed, so they can be searched and quoted." },
      { q: "Does our data leave our premises?", a: "No. The model runs on your own server or a private cloud you control." },
      { q: "Will it set our prices?", a: "No. It finds past jobs and applies your costing rules. A person approves every price." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample data shaped like your business." },
    ],
    questions: [
      "Have we built a machine like this before, and what did we quote?",
      "Which projects are behind their dispatch date?",
      "What spares did we supply to this customer in the last two years?",
      "Which vendor gave us the best rate for this material last quarter?",
    ],
  },
  {
    slug: "chemicals-pharma",
    name: "Chemicals and pharma",
    title: "AI for Chemical and Pharma Companies in NCR | TBC",
    description:
      "A private AI brain trained on your batch records, COAs and orders. Find any batch, answer customer queries fast and keep compliance records ready.",
    headline: "Every batch, COA and order, one question away.",
    lead:
      "Batch records, certificates of analysis, specifications and customer complaints sit in different files and registers. We train a private AI model on your own records, kept on your own server, so QA, sales and dispatch can find any answer with its source.",
    processes: [
      { name: "Batch traceability", symptom: "Tracing a batch to raw materials and customers takes a day.", fix: "Raw material lots, batches and dispatches linked and searchable." },
      { name: "COAs", symptom: "COAs are typed by hand from lab registers.", fix: "COAs drafted from test results for QA to check and sign." },
      { name: "Customer queries", symptom: "Spec and document requests wait for QA to dig out files.", fix: "Specs, MSDS and past COAs found in seconds." },
      { name: "Complaints", symptom: "Complaints are handled one by one, patterns go unnoticed.", fix: "Complaints linked to batches, so recurring causes show up." },
      { name: "Orders and dispatch", symptom: "Order status needs calls between sales, stores and QA.", fix: "One view from order to release to dispatch." },
      { name: "Audit readiness", symptom: "Audits mean days of pulling records together.", fix: "Records indexed so auditors' questions are answered quickly." },
    ],
    faqs: [
      { q: "Is our data safe?", a: "It stays on your own server or a private cloud you control and is never used to train anyone else's AI." },
      { q: "Will AI sign COAs?", a: "No. It drafts from your test results; QA reviews and signs." },
      { q: "Does it replace our ERP or LIMS?", a: "No. It reads from the systems you already use." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample data shaped like your business." },
    ],
    questions: [
      "Which customers received material from batch 2411-07?",
      "Show the last three COAs we issued for this product.",
      "Which complaints this year trace back to the same raw material supplier?",
      "Which orders are waiting for QA release?",
    ],
  },
  {
    slug: "professional-services",
    name: "CA, legal and consulting firms",
    title: "Private AI for CA, Law and Consulting Firms | TBC",
    description:
      "A private AI brain trained on your past matters, working papers and opinions. Find precedent work fast, draft faster and keep client data confidential.",
    headline: "Your firm's know-how, searchable in seconds, and confidential.",
    lead:
      "Your best asset is what the firm has already done: past opinions, working papers, filings and research. Today it sits in folders and inboxes. We train a private AI model on your own files, on a server you control, so every partner and associate can find and reuse it.",
    processes: [
      { name: "Precedent search", symptom: "Associates redo research that the firm already did.", fix: "Past matters and opinions searchable by question, with the source file." },
      { name: "Drafting", symptom: "First drafts start from a blank page or an old file.", fix: "First drafts from your own approved templates and past work, for a person to review." },
      { name: "Compliance calendar", symptom: "Due dates are tracked in spreadsheets per client.", fix: "Every client's filings and due dates in one view, with reminders." },
      { name: "Notices and replies", symptom: "Each notice is answered from scratch.", fix: "Similar past notices and replies found instantly." },
      { name: "Client queries", symptom: "Simple client questions take a partner's time.", fix: "Answers drafted from the client's own file for a person to send." },
      { name: "Knowledge retention", symptom: "When someone leaves, their knowledge leaves too.", fix: "Work product kept and searchable by the whole firm." },
    ],
    faqs: [
      { q: "Is client confidentiality protected?", a: "Yes. The model runs on your own server or a private cloud you control. Nothing goes to public AI tools, and your data never trains anyone else's model." },
      { q: "Will it give legal or tax advice?", a: "No. It finds and drafts from your own work. Professionals review and decide." },
      { q: "Does it work with our document folders?", a: "Yes. It reads Word, PDF, Excel and email archives." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample documents, so no client data is needed." },
    ],
    questions: [
      "Have we advised on a clause like this before, and what was our position?",
      "How did we reply to a similar GST notice last year?",
      "Which clients have filings due this week?",
      "Summarise everything we hold on this client's 2025 audit.",
    ],
    scene: "distribution",
  },
  {
    slug: "construction-real-estate",
    name: "Construction and real estate",
    title: "AI for Construction and Real Estate Firms in NCR | TBC",
    description:
      "A private AI brain trained on your BOQs, site reports, bookings and payment schedules. Track projects and buyers and quote faster. Runs on your server.",
    headline: "Projects, sites and buyers, answered in one place.",
    lead:
      "BOQs, site reports, purchase orders, bookings and payment schedules sit across teams and spreadsheets. We train a private AI model on your own records so project heads, sales and accounts get answers in seconds.",
    processes: [
      { name: "Estimation", symptom: "Every BOQ is built from scratch.", fix: "Past BOQs and rates found and reused, for the estimator to adjust." },
      { name: "Site progress", symptom: "Progress reports arrive as photos and voice notes.", fix: "Daily progress logged per site and summarised for management." },
      { name: "Material control", symptom: "Material ordered twice or not at all.", fix: "Orders, deliveries and consumption linked per site." },
      { name: "Buyer payments", symptom: "Overdue instalments are tracked in spreadsheets.", fix: "Every buyer's schedule and dues in one view, with reminders." },
      { name: "Buyer queries", symptom: "Sales staff dig through files for each buyer question.", fix: "Answers from the buyer's own records in seconds." },
      { name: "Subcontractor bills", symptom: "Bills are checked against measurements by hand.", fix: "Bills matched to recorded measurements and rates." },
    ],
    faqs: [
      { q: "Does our data leave our premises?", a: "No. It runs on your own server or a private cloud you control." },
      { q: "Does it replace our ERP?", a: "No. It reads from what you already use." },
      { q: "Can site teams use it on their phones?", a: "Yes. Questions and updates work from a phone." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample data shaped like your business." },
    ],
    questions: [
      "What did we quote for a similar project last year, and where did costs overrun?",
      "Which buyers have instalments overdue this month?",
      "How much cement did Tower B consume against plan?",
      "Which subcontractor bills are pending measurement checks?",
    ],
  },
  {
    slug: "logistics",
    name: "Logistics and transport",
    title: "AI for Logistics and Transport Companies in NCR | TBC",
    description:
      "A private AI brain trained on your consignments, rates, PODs and invoices. Quote lanes faster, find any shipment and chase payments. Runs on your server.",
    headline: "Every lane, consignment and invoice, answered in seconds.",
    lead:
      "Rates live in spreadsheets, PODs in photos and payment follow-ups in WhatsApp. We train a private AI model on your own records so operations, sales and accounts can ask and get the answer with its source.",
    processes: [
      { name: "Rate quotes", symptom: "Lane rates are recalled from memory or old emails.", fix: "Past rates per lane and customer found instantly." },
      { name: "Shipment status", symptom: "Customers call for status and the team calls drivers.", fix: "Every consignment's status in one place." },
      { name: "PODs", symptom: "Proofs of delivery are photos scattered in phones.", fix: "PODs collected per consignment and attached to the invoice." },
      { name: "Billing and receivables", symptom: "Bills wait for PODs and payments are chased by hand.", fix: "Bills raised on POD and overdue payments tracked per customer." },
      { name: "Fleet costs", symptom: "Fuel and repair costs are known only monthly.", fix: "Costs logged per vehicle and trip." },
      { name: "MD reports", symptom: "Daily figures are compiled by hand.", fix: "Key figures sent to your phone every morning." },
    ],
    faqs: [
      { q: "Does our data leave our premises?", a: "No. It runs on your own server or a private cloud you control." },
      { q: "Will it work with our current software?", a: "Yes. We read from what you already use." },
      { q: "Can drivers use it?", a: "Yes. PODs and updates can come from a phone." },
      { q: "Can we see it first?", a: "Yes. We build a free demo on sample data shaped like your business." },
    ],
    questions: [
      "What rate did we quote this customer for Delhi to Pune last time?",
      "Which consignments are still waiting for POD?",
      "Who owes us money for more than 45 days?",
      "Which vehicles cost the most per kilometre last month?",
    ],
    scene: "distribution",
  },
  {
    slug: "healthcare",
    name: "Hospitals and clinics",
    title: "Private AI for Hospitals and Clinics in India | TBC",
    description:
      "Heili, a private AI trained on your hospital's own records and run on your own servers, answers staff questions with the source attached. Patient data stays inside.",
    headline: "Private AI for hospitals and clinics, with patient records that never leave the building.",
    lead:
      "Billing queries that wait on one person in accounts. TPA and insurance follow-ups tracked on paper. Policies and SOPs nobody can find on a night shift. We start with the office work around patient care, connect the records you already keep, and run the model on your own servers.",
    processes: [
      { name: "Insurance and TPA claims", symptom: "Nobody can say which claims are pending, queried or short-paid without opening each file.", fix: "One list of every claim with its status, last query and amount due, updated from the records you already keep." },
      { name: "Billing questions", symptom: "Patients and staff wait while accounts looks up what a package included.", fix: "Answers on packages, rates and past bills in plain language, with the bill or rate card attached." },
      { name: "SOPs and policies", symptom: "Staff on a night shift can't find the current version of a procedure or policy.", fix: "Ask in plain words and get the current document, with the section that answers the question." },
      { name: "Stores and pharmacy stock", symptom: "Items run short while others expire on the shelf.", fix: "Reorder and expiry alerts from actual usage, watched every day." },
      { name: "Reports for management", symptom: "Occupancy, collections and pending claims are typed up by hand every morning.", fix: "Those figures sent to management's phones automatically." },
    ],
    faqs: [
      { q: "Does the AI give medical advice?", a: "No. It answers from your hospital's own records and documents, with the source attached, for office, billing, claims and policy questions. Clinical decisions stay with your doctors." },
      { q: "Where does patient data go?", a: "Nowhere outside. The model runs on your own server or a private cloud account in your hospital's name, and patient data never trains any outside model. Personal data is handled under the Digital Personal Data Protection Act, 2023." },
      { q: "Do we have to replace our HIS or billing software?", a: "No. We connect to what you already use and read from it." },
      { q: "Who can see what?", a: "Access follows each person's role, so billing sees billing and a ward sees its own SOPs. Every query is logged." },
    ],
    questions: [
      "Which insurance claims are still pending for more than 30 days, and why?",
      "What did the knee replacement package include for this patient's bill?",
      "Where is the current SOP for blood transfusion, and what does it say about consent?",
      "Which medicines expire in the next 60 days?",
    ],
  },
  {
    slug: "education",
    name: "Universities and colleges",
    title: "Private AI for Universities and Colleges | TBC",
    description:
      "Heili, a private AI trained on your institution's own records, answers admissions, fees and policy questions with the source attached, on your own servers.",
    headline: "Private AI for universities and colleges, trained on your own records.",
    lead:
      "The same admissions questions answered by hand every day. Fee dues tracked across sheets. Accreditation documents gathered from ten offices at the last minute. We start with the office that takes the most questions, connect the records you already keep, and run the model on your own servers.",
    processes: [
      { name: "Admissions enquiries", symptom: "The admissions team answers the same questions on eligibility, fees and dates all day.", fix: "Answers from your own prospectus, fee structure and notices, with the source attached, and new enquiries logged for follow-up." },
      { name: "Fee dues", symptom: "Nobody can see who owes what without exporting from the fee system.", fix: "One view of dues by programme and batch, with reminders drafted for a person to send." },
      { name: "Accreditation and audits", symptom: "Documents for NAAC, NIRF or audits are collected from every department at the last minute.", fix: "Every document indexed by criterion and year, so the file is found in seconds." },
      { name: "Policies and circulars", symptom: "Staff and students can't find the latest circular or rule.", fix: "Ask in plain words and get the current circular, with the paragraph that answers it." },
      { name: "Reports for the management", symptom: "Admissions, collections and attendance figures are compiled by hand.", fix: "Those figures sent to the management's phones automatically." },
    ],
    faqs: [
      { q: "Is this a chatbot for our website?", a: "It can power one, but the main use is inside: answering staff questions from your own records. Public answers come only from documents you choose to make public." },
      { q: "Where does student data go?", a: "Nowhere outside. The model runs on your own server or a private cloud account in your institution's name, and student data never trains any outside model." },
      { q: "Do we have to replace our ERP or fee software?", a: "No. We connect to what you already use and read from it." },
      { q: "Who can see what?", a: "Access follows each person's role, so the admissions office, accounts and departments each see their own records. Every query is logged." },
    ],
    questions: [
      "How many applications came in for the MBA programme this week compared with last year?",
      "Which students in the 2025 batch have fees due above ₹50,000?",
      "Where are the documents for NAAC criterion 3 for the last three years?",
      "What does the latest circular say about re-examination fees?",
    ],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
