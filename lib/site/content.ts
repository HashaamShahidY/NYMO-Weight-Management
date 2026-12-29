// NYMO Weight Management: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief, word for word. Inner pages are written from the brief's sitemap
// and feature notes until their own copy arrives (brief: "Copy for the other 14 pages follows separately").
// Content rules (brief): software only, never treatment. The homepage, header, footer and adverts say
// "prescribed weight management" or "medication": no medicine names, no drug class names, no "injections"
// or "jabs". The drug class name appears only on /prescribing-workflows/, factually, for clinicians.
// Every page: no weight loss results, no before-and-after, no discounts on medicines, no claim that a
// medicine works. Say "people living with obesity" or "patients". `npm run check:words` tests all of this.
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "verify" | "dash" | "report" | "intake" | "online" | "decide" | "doses" | "checkins" | "reviews" | "schedule"
  | "billing" | "payments" | "pharmacy" | "stock" | "team" | "pathway" | "portal" | "brand" | "ai" | "audit";
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string; step: number;
  main: Block; features: { h2: string; items: Feature[] }; second?: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Weight Management",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://nymoweightmanagement.co.uk",
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  topline: "For clinics, pharmacies and healthcare providers",
  strap: "Software to launch, run and grow a medical weight management service.",
  notice: "NYMO provides software to healthcare organisations. We do not prescribe or supply medicines, or give weight loss advice. If you are a patient, please contact your clinic, pharmacy or GP.",
};

// Footer column 6. No link yet = the site is not confirmed as live, so there is never a dead link.
export const SUITE: [string, string | null][] = [
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Rx", null],
  ["NYMO PMR", null],
  ["NYMO PGD", null],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets. "Prescribing workflows" stays plain: it shows on the homepage too.
export const NAV: NavGroup[] = [
  {
    id: "clinic", label: "Clinic",
    promo: { title: "One record for the whole service", text: "Assessments, checks, prescriptions, reviews and payments, kept together for every patient.", href: "/clinic-software/", cta: "Explore the platform" },
    items: [
      ["Clinic software", "/clinic-software/", "Records, booking, forms, video, payments and reporting"],
      ["Patient assessments and eligibility", "/patient-assessments-eligibility/", "Questionnaires, identity, weight, height and BMI checks"],
      ["Monitoring and follow-up", "/medication-monitoring/", "Check-ins, side effects, review dates and progress"],
      ["Bariatric clinics", "/bariatric-clinic-software/", "Surgical pathway, team assessment and long-term follow-up"],
      ["AI documentation", "/ai-clinical-documentation/", "Notes and letters drafted for your clinician to approve"],
    ],
  },
  {
    id: "prescribing", label: "Prescribing and Pharmacy",
    promo: { title: "From the decision to the doorstep", text: "The prescriber decides, the pharmacy prepares the order and your team can see where it is.", href: "/pharmacy-fulfilment/", cta: "See pharmacy fulfilment" },
    items: [
      ["Prescribing workflows", "/prescribing-workflows/", "Prescriber review, dose changes, checks and audit trail"],
      ["Pharmacy fulfilment", "/pharmacy-fulfilment/", "Sending approved prescriptions, dispensing and order status"],
    ],
  },
  {
    id: "online", label: "Online Service",
    promo: { title: "Launch under your own name", text: "Your website, sign-up journey and patient portal, with NYMO running the service behind it.", href: "/white-label-websites/", cta: "See white-label websites" },
    items: [
      ["Online weight loss clinics", "/online-weight-loss-clinic-platform/", "Run a remote service, from sign-up to delivery"],
      ["White-label websites", "/white-label-websites/", "A branded website, onboarding and portal"],
      ["Subscriptions and payments", "/subscriptions-payments/", "Plans, renewals, failed payments, pauses and cancellations"],
      ["Patient portal", "/patient-portal/", "What your patients see and do online"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-9: brief section 14, in order (the homepage shows these). 10 on: product pages only.
// Answers may contain links (trusted copy).
export const HOME_FAQS = 10;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Weight Management?", "It is software for UK clinics, pharmacies and online providers that run medical weight management services. It covers assessments, checks, prescribing, pharmacy orders, reviews and payments."],
  ["Does NYMO supply weight loss medicines?", "No. NYMO is a software company. Our customers are responsible for clinical decisions, prescribing and supply."],
  ["Can you help us launch an online weight loss clinic?", "Yes. We can provide the software, branded website and patient sign-up. You will still need your own clinical team, pharmacy arrangements and the right registrations."],
  ["Can we record weight, height and BMI checks?", "Yes. Your team can record the evidence used, the result and the person who confirmed it. Your prescriber remains responsible for the check."],
  ["Can patients subscribe and pay each month?", "Yes. You can set up recurring payments, manage renewals and follow up failed payments."],
  ["Does it work with our pharmacy?", "NYMO PMR connects dispensing to the rest of the platform. If you use another pharmacy or system, talk to us about the options."],
  ["Can pharmacies use it to start a weight management service?", "Yes. Pharmacies can use the same assessment, consultation, review and payment tools."],
  ["Is it suitable for bariatric clinics?", "It can support consultations, team assessment, consent and follow-up. Book a demo and we will show you what fits your surgical pathway."],
  ["How is patient data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on your service, team size and the products you need. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
  // product pages
  ["What counts as evidence for a check?", "Your clinical lead decides. It could be a measurement taken in clinic, a check on a video call or a photo the patient sends. NYMO records which one was used, the result and who confirmed it."],
  ["Can a prescriber decline, or ask for more information?", "Yes. Approve, decline and ask for more information are equal choices. Each one is recorded with the prescriber’s reason, and the patient is told what happens next."],
  ["Does the AI decide who is eligible?", "No. NYMO Smart AI drafts notes and letters. It does not decide who is eligible or what to prescribe. Those decisions stay with your prescribers."],
  ["What happens when a patient reports a side effect?", "It goes to the top of your clinical team’s list, in the patient’s own words. A clinician reads it, decides what to do and records it. NYMO does not give the patient clinical advice."],
  ["Can we pause a plan when treatment is paused?", "Yes. Billing sits beside the review status, so your team can pause a plan when treatment is paused, changed or stopped."],
  ["Can we share information with the patient’s GP?", "Yes. You can draft a letter to the GP from the record, and send it once your clinician has approved it and the patient has agreed."],
  ["What do patients see in the portal?", "Your clinic’s name and colours, plain wording and only what your team has chosen to share. They can complete forms, log progress, report side effects, send messages and manage their plan."],
  ["Who checks the wording on our website?", "You do. We set up the site with your brand and sign-up journey, and you approve every page. Ask your compliance lead to check it against the rules on advertising medicines before it goes live."],
  ["Can each member of the bariatric team have their own access?", "Yes. Surgeons, physicians, dietitians, psychologists, nurses and coordinators can each have a role, so they see and record only what they need."],
];

// Clinic workflow (brief section 5): seven steps. Third value = who it involves.
export const WORKFLOW: [title: string, text: string, who: string][] = [
  ["Sign up", "Patients register, complete their health questionnaire and give consent online.", "Patient"],
  ["Check", "Your team confirms identity, weight, height and BMI.", "Clinic team"],
  ["Consult", "The prescriber speaks with the patient and reviews their history.", "Prescriber and patient"],
  ["Decide", "The prescriber approves, declines or asks for more information.", "Prescriber"],
  ["Fulfil", "The pharmacy receives the approved prescription and prepares the order.", "Pharmacy"],
  ["Review", "Regular check-ins record progress, side effects and concerns.", "Patient and clinic team"],
  ["Continue or stop", "The prescriber decides what happens next, and the plan is updated.", "Prescriber"],
];

/* ---------- real-life photos ----------
   Brief: "Photos of clinicians, pharmacists and patients of different body sizes in normal, respectful
   settings". Avoid pens, vials, pills, tape measures, scales, before-and-after, headless photos of larger
   bodies. Files: public/images, credits: public/images/CREDITS.md. A photo that is not there is left out. */
const PH = {
  team: ["team-at-laptop", "Two colleagues smile at a laptop together in a bright shared office"],
  online: ["online-patient", "A woman in glasses smiles at a table with her laptop open"],
  prescriber: ["prescriber-and-patient", "A clinician in a white coat smiles as she talks to a patient"],
  listening: ["listening-closely", "Two women talk on a sofa, one listening closely to the other"],
  window: ["check-in-by-window", "A woman reads a notebook on a sofa beside a garden window"],
  payment: ["card-payment", "A man pays by card as a clinician in plum scrubs holds the reader"],
  pharmacist: ["pharmacist-dispensary", "A pharmacist smiles as she reaches for a dispensary shelf"],
  welcome: ["clinician-welcome", "A clinician with a stethoscope greets a patient warmly"],
  portal: ["portal-from-home", "A person in glasses smiles, phone in hand, relaxing at home with a dog"],
  brand: ["planning-the-brand", "Two people plan together at a round table with a tablet and coffee"],
  notes: ["writing-up-notes", "A woman in glasses writes up notes on a laptop at her desk"],
  secure: ["focused-at-laptop", "A man in a plum shirt works at a laptop in a light-filled office"],
  planning: ["planning-your-service", "A woman explains an idea to colleagues across a table, notebook open"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-portrait", "A woman in glasses and a plum top listens during a conversation"];
export const HOME_PHOTO: PhotoRef = PH.planning;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/clinic-software/": PH.team, "/online-weight-loss-clinic-platform/": PH.online,
  "/prescribing-workflows/": PH.prescriber, "/patient-assessments-eligibility/": PH.listening,
  "/medication-monitoring/": PH.window, "/subscriptions-payments/": PH.payment,
  "/pharmacy-fulfilment/": PH.pharmacist, "/bariatric-clinic-software/": PH.welcome,
  "/patient-portal/": PH.portal, "/white-label-websites/": PH.brand,
  "/ai-clinical-documentation/": PH.notes, "/security-compliance-integrations/": PH.secure,
};

// Connected platform diagram (brief section 3): five parts around one patient record
export const HUB: { id: string; icon: IconName; t: string; line: string }[] = [
  { id: "assessment", icon: "form", t: "Assessment", line: "Questionnaire complete, BMI checked on a video call" },
  { id: "prescriber", icon: "user", t: "Prescriber", line: "Approved on 4 March, reason recorded" },
  { id: "pharmacy", icon: "pharmacy", t: "Pharmacy", line: "Last order delivered on 7 March" },
  { id: "review", icon: "calendar", t: "Review", line: "Check-in form back, one question for the clinician" },
  { id: "payment", icon: "card", t: "Payment", line: "Plan active, renews once the review is done" },
];

// Who we support (brief section 4): four equal cards, no icons
export const AUDIENCES: Card[] = [
  { t: "Weight management clinics", p: "Run consultations, reviews and long-term programmes from one patient record.", l: ["Clinic software", "/clinic-software/"], img: PH.team },
  { t: "Online providers", p: "Take patients from sign-up to video consultation, prescribing and delivery.", l: ["Online weight loss clinics", "/online-weight-loss-clinic-platform/"], img: PH.online },
  { t: "Pharmacies", p: "Add a weight management service and connect it to your dispensing work.", l: ["Pharmacy fulfilment", "/pharmacy-fulfilment/"], img: PH.pharmacist },
  { t: "Bariatric clinics", p: "Coordinate assessment, surgery, consent and follow-up across the whole team.", l: ["Bariatric clinics", "/bariatric-clinic-software/"], img: PH.welcome },
];

// Platform features (brief section 6): six cards, each with one line icon
export const FEATURES: Card[] = [
  { icon: "form", t: "Online assessments", p: "Collect medical history, current medicines, goals and consent before the consultation.", l: ["Patient assessments and eligibility", "/patient-assessments-eligibility/"] },
  { icon: "video", t: "Appointments and video", p: "Offer online booking, send reminders and hold remote consultations.", l: ["Clinic software", "/clinic-software/"] },
  { icon: "pen", t: "Prescribing", p: "Create prescriptions from the patient record, with interaction alerts and an audit trail.", l: ["Prescribing workflows", "/prescribing-workflows/"] },
  { icon: "history", t: "Progress tracking", p: "See weight, check-ins and reported side effects over time.", l: ["Monitoring and follow-up", "/medication-monitoring/"] },
  { icon: "card", t: "Subscriptions", p: "Automate recurring payments and renewals, and deal with failed payments sooner.", l: ["Subscriptions and payments", "/subscriptions-payments/"] },
  { icon: "chart", t: "Reports", p: "See active patients, reviews due and income without building another spreadsheet.", l: ["Clinic software", "/clinic-software/"] },
];

export const SECURITY: { t: string; p: string }[] = [
  { t: "Clinical audit trail", p: "See which checks were completed, who made the decision and when." },
  { t: "Controlled access", p: "Role-based permissions help keep prescribing with approved prescribers and limit what other staff can see." },
  { t: "UK data hosting", p: "Patient data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
  { t: "Clinical safety", p: "DCB0129 clinical safety documentation, with support for your own DCB0160 duties." },
];

// Implementation (brief section 13)
export const SETUP: [title: string, text: string][] = [
  ["Plan", "We map your service, checks, prescribers, pharmacy and payment plans."],
  ["Configure", "We set up your forms, review dates, templates, branding and user roles."],
  ["Move and train", "We help import your existing patients and train each team."],
  ["Go live", "You open to patients with UK-based support on hand."],
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Booking, records and day-to-day clinic management.", "Cl", true],
  ["NYMO Rx", "Electronic private prescribing.", "Rx", true],
  ["NYMO PMR", "Pharmacy, dispensing and stock management.", "PMR", true],
  ["NYMO Smart AI", "Notes and letters drafted for clinician approval.", "AI", false],
  ["NYMO Pay", "One-off and recurring patient payments.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there)
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"], ["WhatsApp Business", "whatsapp"],
  ["Stripe", "stripe"], ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const PORTAL_LIST = ["Complete assessments and check-ins", "Log weight and progress", "Report side effects", "Message the care team", "Manage their subscription"];

/* Inner pages (sitemap 2-12). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which workflow step opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/clinic-software/", group: "Clinic", h1: "Weight management clinic software",
    title: "Weight Management Clinic Software | NYMO Clinic Platform",
    meta: "Weight management clinic software for UK providers: patient records, booking, online forms, video, payments and reporting in one connected platform.",
    lead: "Records, booking, forms, video, payments and reporting, in one platform your whole team can work from.",
    step: 0,
    main: {
      h2: "Start each day knowing who needs you",
      p: ["A growing service creates a lot of small jobs. A check to confirm, a review to book, a payment to chase, a question about an order. Spread across five tools, they are easy to miss.", "NYMO puts them on one screen. Your team can see today’s appointments, the checks waiting for a second look, the reviews that are due and the payments that failed."],
      ticks: ["One list of what needs attention today", "In-person and video appointments together", "Checks, reviews and payments beside each patient"],
      mock: "dash",
    },
    features: {
      h2: "The everyday work, in one place", items: [
        ["record", "One patient record", "Assessments, notes, prescriptions, letters and messages in date order."],
        ["calendar", "Booking and reminders", "Set up clinics, rooms and video slots, with reminders patients can act on."],
        ["form", "Online forms", "Send the right questionnaire for each service and see who has finished."],
        ["video", "Video consultations", "Start the call from the appointment and write notes beside it."],
        ["card", "Payments", "Take one-off payments and run recurring plans with NYMO Pay."],
        ["users", "Roles for every team", "Reception, clinicians, prescribers and managers each see what they need."],
      ],
    },
    second: {
      h2: "Reports without another spreadsheet", p: ["See how many patients are active, how many reviews happened on time and how income is moving, ready for your monthly meeting."],
      mock: "report",
    },
    related: ["/patient-assessments-eligibility/", "/subscriptions-payments/", "/pricing/"], faqs: [0, 6, 4, 9],
  },
  {
    slug: "/online-weight-loss-clinic-platform/", group: "Online Service", h1: "Online weight loss clinic platform",
    title: "Online Weight Loss Clinic Platform for UK Providers | NYMO",
    meta: "An online weight loss clinic platform for UK providers: patient sign-up, independent checks, video consultations, prescribing and delivery updates.",
    lead: "Run a remote service from sign-up to delivery, with a prescriber’s decision at the centre of it.",
    step: 0,
    main: {
      h2: "A remote service that never skips a step",
      p: ["Patients cannot ask at a front desk. They need to know what they have done, what comes next and who is looking at their information.", "NYMO shows each person a clear path, and shows your team exactly where everyone is. Nobody reaches a prescription without their checks and a prescriber’s decision."],
      ticks: ["Identity, weight, height and BMI checked before a decision", "Video consultation built into the pathway", "Order updates shown to the patient and your team"],
      callout: "You will still need your own clinical team, pharmacy arrangements and the right registrations.",
      mock: "online",
    },
    features: {
      h2: "Everything a remote service needs", items: [
        ["user", "Sign-up and identity", "Collect details, history and consent, and record how identity was checked."],
        ["clipboard", "Independent checks", "Record weight, height and BMI with the evidence behind each one."],
        ["video", "Video consultations", "Patients join from the portal, with notes written beside the call."],
        ["shield", "A prescriber decides", "Approve, decline or ask for more information, with the reason recorded."],
        ["box", "Orders and delivery", "See when an order is received, dispensed and on its way."],
        ["layout", "Your own brand", "Your website, sign-up journey and portal, in your name."],
      ],
    },
    second: {
      h2: "Questions asked once, in the right order", p: ["Build your questionnaire from sections your clinical lead approves. Answers that need a closer look are marked for the prescriber, and the patient does not have to repeat themselves."],
      mock: "intake",
    },
    related: ["/white-label-websites/", "/patient-assessments-eligibility/", "/pharmacy-fulfilment/"], faqs: [2, 1, 11, 8],
  },
  {
    slug: "/prescribing-workflows/", group: "Prescribing and Pharmacy", h1: "GLP-1 prescribing workflows",
    title: "GLP-1 Prescribing Workflows for UK Clinics | NYMO",
    meta: "Prescribing workflow software for UK clinics: prescriber review, recorded checks, dose changes with reasons, clear decisions and a full audit trail.",
    lead: "Prescriber review, dose changes, checks and an audit trail, for UK clinics that prescribe within a weight management service.",
    step: 3,
    main: {
      h2: "The evidence first, then the decision",
      p: ["GLP-1 medicines are prescription-only. The prescriber is responsible for each decision, and needs the independent checks, the medical history and the current medicines list in view before making it.", "NYMO brings those together on one screen. The prescriber can approve, decline or ask for more information, and the reason is kept with the record."],
      ticks: ["Checks and history shown before the decision", "Interaction and allergy alerts", "Approve, decline or ask, with a reason each time"],
      callout: "NYMO supports the prescriber. It does not recommend a medicine or a dose, or decide who is eligible.",
      mock: "decide",
    },
    features: {
      h2: "Careful steps, clearly recorded", items: [
        ["clipboard", "Checks before prescribing", "A short list your clinical lead sets, completed before each decision."],
        ["pen", "Private prescriptions", "Create and sign electronic private prescriptions with NYMO Rx."],
        ["history", "Dose changes", "See what changed, when, by whom and why."],
        ["alert", "Alerts", "Interactions, allergies and answers that need a closer look."],
        ["key", "Approved prescribers only", "Prescribing stays with the people you have given that role."],
        ["mail", "Letters to the GP", "Keep the patient’s GP informed, with letters your clinician approves."],
      ],
    },
    second: {
      h2: "Every dose change has a reason beside it", p: ["When a dose is raised, held, lowered or stopped, the prescriber’s reason and the review it was based on stay together. The next clinician can follow the thinking in seconds."],
      mock: "doses",
    },
    related: ["/patient-assessments-eligibility/", "/medication-monitoring/", "/pharmacy-fulfilment/"], faqs: [11, 3, 12, 15],
  },
  {
    slug: "/patient-assessments-eligibility/", group: "Clinic", h1: "Patient assessments and eligibility verification",
    title: "Patient Eligibility and BMI Verification Software | NYMO",
    meta: "Patient assessment software for weight management services. Record health questionnaires and identity, weight, height and BMI checks with evidence.",
    lead: "Health questionnaires, with identity, weight, height and BMI checks that show their evidence.",
    step: 1,
    main: {
      h2: "Show what was checked, how and by whom",
      p: ["A questionnaire tells you what the patient said. It does not tell you whether anyone confirmed it. If a decision is questioned later, that difference matters.", "NYMO keeps each answer beside its check: the evidence used, the result, the date and the person who confirmed it. The prescriber sees all of it before deciding."],
      ticks: ["Identity, weight, height and BMI in one record", "The evidence kept beside each result", "Checks still open are shown clearly"],
      callout: "Your prescriber remains responsible for the check. NYMO keeps the record.",
      mock: "verify",
    },
    features: {
      h2: "Assessments that stand up to questions", items: [
        ["form", "Health questionnaires", "Medical history, current medicines, goals and consent, before the consultation."],
        ["user", "Identity checks", "Record the document seen, how it was checked and who did it."],
        ["clipboard", "Weight, height and BMI", "Record measured values beside the ones the patient gave."],
        ["alert", "Answers to look at", "Conditions, medicines and gaps are marked for a clinician to read."],
        ["chat", "Ask for more", "Request a clearer photo or a missing detail without a phone call."],
        ["history", "A dated trail", "Every change to an answer or a check is recorded."],
      ],
    },
    second: {
      h2: "A questionnaire people can finish", p: ["Plain questions, one section at a time, with the option to stop and come back. Patients can explain things in their own words, and choose how they would like to be spoken to."],
      mock: "intake",
    },
    related: ["/prescribing-workflows/", "/clinic-software/", "/security-compliance-integrations/"], faqs: [3, 10, 11, 8],
  },
  {
    slug: "/medication-monitoring/", group: "Clinic", h1: "Medication monitoring and follow-up",
    title: "Medication Monitoring and Follow-Up Software | NYMO",
    meta: "Medication monitoring software for weight management services. Send check-ins, see reported side effects, set review dates and follow progress.",
    lead: "Check-ins, side effects, review dates and progress, seen before the next order.",
    step: 5,
    main: {
      h2: "Hear from patients before the next order",
      p: ["Between appointments, a lot can change. Someone feels unwell, starts a new medicine or stops for a while. If the next order goes out anyway, nobody has asked.", "NYMO sends the check-in, brings anything worrying to your clinical team and shows the prescriber the latest information before they decide whether to continue."],
      ticks: ["Check-in forms sent on the dates you set", "Reported side effects at the top of the list", "Each check-in reviewed by a named clinician"],
      callout: "NYMO does not judge a side effect. It makes sure a clinician sees it.",
      mock: "checkins",
    },
    features: {
      h2: "Follow-up that does not rely on memory", items: [
        ["calendar", "Review dates", "Every patient has a next date, from the first appointment."],
        ["form", "Check-in forms", "The same questions each time, so answers can be compared."],
        ["alert", "Side effects", "Patients can report a concern at any time, not only at a review."],
        ["history", "Progress over time", "Weight, check-ins and notes in date order."],
        ["chat", "Reminders", "Send a reminder by text, email or WhatsApp."],
        ["doc", "Continue or stop", "The prescriber records what happens next, and why."],
      ],
    },
    second: {
      h2: "Know who is due, and who has gone quiet", p: ["One list shows who is due, who is overdue and who needs a prescriber. Missed check-ins go back on the list with a note of who has been in touch."],
      mock: "reviews",
    },
    related: ["/subscriptions-payments/", "/patient-portal/", "/prescribing-workflows/"], faqs: [13, 14, 16, 15],
  },
  {
    slug: "/subscriptions-payments/", group: "Online Service", h1: "Subscriptions and recurring payments",
    title: "Subscription Payments for Weight Management Clinics | NYMO",
    meta: "Subscription and recurring payment software for weight management clinics. Run plans, renewals, failed payments, pauses and cancellations with care.",
    lead: "Plans, renewals, failed payments, pauses and cancellations, beside the clinical record.",
    step: 6,
    main: {
      h2: "A plan that waits for the prescriber",
      p: ["A payment system on its own will keep charging, whether or not a review has happened. That is unfair to patients and uncomfortable for your team.", "NYMO shows the next payment beside the next review. When treatment is paused, changed or stopped, your team can pause the plan in the same place."],
      ticks: ["Next payment and next review side by side", "Pause, restart or cancel with a recorded reason", "Patients can see what they are paying for"],
      mock: "billing",
    },
    features: {
      h2: "Fair, clear and easy to run", items: [
        ["card", "Your own plans", "Decide what each plan covers, how often it renews and what costs extra."],
        ["repeat", "Renewals", "See what renews this week, and which patients need a review first."],
        ["alert", "Failed payments", "Retry a payment or contact the patient, with every attempt recorded."],
        ["history", "Pauses", "Stop payments when care stops, and restart when the prescriber is ready."],
        ["x", "Cancellations", "Patients can see how to cancel, and your team sees why they did."],
        ["link", "Accounts", "Works with Stripe, Xero and QuickBooks."],
      ],
    },
    second: {
      h2: "Deal with failed payments sooner", p: ["Cards expire. See which payments failed and why, then send a polite message with a secure link, or offer another way to pay."],
      mock: "payments",
    },
    related: ["/medication-monitoring/", "/patient-portal/", "/pricing/"], faqs: [4, 14, 9, 16],
  },
  {
    slug: "/pharmacy-fulfilment/", group: "Prescribing and Pharmacy", h1: "Pharmacy integration and fulfilment",
    title: "Pharmacy Integration and Fulfilment Software | NYMO",
    meta: "Pharmacy integration for weight management services. Send approved prescriptions to NYMO PMR, follow dispensing and show order status to your team.",
    lead: "Send approved prescriptions, follow dispensing and see each order’s status without another phone call.",
    step: 4,
    main: {
      h2: "An answer to “where is my order?”",
      p: ["It is one of the most common questions a service hears. The answer often sits in the pharmacy’s system, one phone call and one email away.", "With NYMO PMR, the approved prescription, the pharmacist’s checks and the delivery follow one trail. Your team and the pharmacy see the same status, and the patient does too."],
      ticks: ["Approved prescriptions sent electronically", "Queries answered on the order itself", "Dispensed, sent and delivered shown to everyone who needs it"],
      mock: "pharmacy",
    },
    features: {
      h2: "For the clinic and the pharmacy", items: [
        ["link", "Electronic orders", "A signed prescription goes straight to the pharmacy’s queue."],
        ["clipboard", "Pharmacist checks", "Clinical and accuracy checks recorded on the order."],
        ["chat", "Queries in one place", "The pharmacist asks, the prescriber answers and both are kept."],
        ["box", "Stock and expiry dates", "See what is on the shelf and what is close to its date."],
        ["mobile", "Updates for the patient", "Patients see their order’s progress in the portal."],
        ["users", "Run your own service", "Pharmacies can use the same assessment, consultation and review tools."],
      ],
    },
    second: {
      h2: "Stock your team can trust", p: ["See what is on the shelf, what is running low and what needs using first, so an approved order is not held up by a surprise."],
      mock: "stock",
    },
    related: ["/prescribing-workflows/", "/online-weight-loss-clinic-platform/", "/subscriptions-payments/"], faqs: [5, 6, 1, 8],
  },
  {
    slug: "/bariatric-clinic-software/", group: "Clinic", h1: "Bariatric clinic management",
    title: "Bariatric Clinic Software for UK Providers | NYMO",
    meta: "Bariatric clinic software for UK providers. Bring team assessment, consent, the surgical pathway and long-term follow-up together on one record.",
    lead: "The surgical pathway, team assessment, consent and long-term follow-up, on one patient record.",
    step: 2,
    main: {
      h2: "One plan, agreed by the whole team",
      p: ["A decision about surgery draws on several people: the surgeon, the physician, the dietitian, the psychologist and the nurse. When their notes sit in different places, the coordinator spends the week chasing.", "NYMO keeps each assessment in one place, shows whose is still to come and records what the team agreed."],
      ticks: ["Each specialist’s assessment on one record", "Consent recorded over more than one conversation", "The team’s decision, and who was there"],
      mock: "team",
    },
    features: {
      h2: "From first referral to yearly review", items: [
        ["users", "Team assessment", "Surgeon, physician, dietitian, psychologist and nurse, each with their own form."],
        ["doc", "Consent", "Record what was explained, the questions asked and the patient’s decision."],
        ["calendar", "Dates that connect", "Clinic visits, tests, theatre and reviews planned together."],
        ["record", "Theatre and discharge notes", "Kept with the rest of the record, not in a separate file."],
        ["repeat", "Long-term follow-up", "Reviews and blood tests planned for years, not weeks."],
        ["mail", "Letters to the GP", "Clear letters after each stage, approved by your clinician."],
      ],
    },
    second: {
      h2: "Follow-up that lasts for years", p: ["Set the review points your team uses after surgery and let NYMO remember them. Patients who move, change number or miss a visit stay on the list."],
      callout: "Your clinical team sets the schedule. The software reminds you when it is due.",
      mock: "pathway",
    },
    related: ["/clinic-software/", "/medication-monitoring/", "/ai-clinical-documentation/"], faqs: [7, 18, 15, 8],
  },
  {
    slug: "/patient-portal/", group: "Online Service", h1: "Patient portal",
    title: "Patient Portal for Weight Management Services | NYMO",
    meta: "A patient portal for weight management services. Patients complete check-ins, log progress, report side effects, send messages and manage their plan.",
    lead: "One secure place for your patients to complete check-ins, ask questions and manage their plan.",
    step: 5,
    main: {
      h2: "Support that does not wait for the next call",
      p: ["People have questions at ten at night, not at two on a Tuesday. If the only way to ask is to phone, many will not.", "The NYMO Patient Portal gives patients one secure place to do what they need to, in plain words, under your clinic’s name."],
      ticks: PORTAL_LIST,
      mock: "portal",
    },
    features: {
      h2: "Kind, clear and private", items: [
        ["form", "Check-ins", "Short forms patients can finish on a phone and come back to."],
        ["history", "Progress", "Patients can log weight, or choose not to look at the numbers."],
        ["alert", "Side effects", "Report a concern in their own words, at any time."],
        ["chat", "Messages", "Questions and answers kept with the record, not in an inbox."],
        ["box", "Orders", "See what has been approved, dispensed and sent."],
        ["lock", "Discreet by default", "Notifications can say only that there is something new to read."],
      ],
    },
    related: ["/medication-monitoring/", "/white-label-websites/", "/subscriptions-payments/"], faqs: [16, 13, 8, 4],
  },
  {
    slug: "/white-label-websites/", group: "Online Service", h1: "White-label weight management websites",
    title: "White-Label Weight Management Websites | NYMO",
    meta: "White-label weight management websites for UK clinics and pharmacies: your brand, sign-up journey and patient portal, with NYMO running behind it.",
    lead: "A branded website, onboarding and portal, with NYMO running the service behind it.",
    step: 0,
    main: {
      h2: "Your brand in front, one system behind",
      p: ["Building a website, a sign-up form and a portal separately means three suppliers and three sets of patient details. Patients notice the joins.", "With NYMO, the colours, wording and tone you choose carry through every screen a patient sees. Try a few on this example clinic."],
      ticks: ["Your name, logo, colours and web address", "One sign-up journey into the patient record", "You keep your brand and your patient relationships"],
      mock: "brand",
    },
    features: {
      h2: "Ready for your patients, easy for your team", items: [
        ["layout", "Your website", "Clear pages about your service, your team and how to start."],
        ["form", "Sign-up journey", "Registration, questionnaire and consent, in your style."],
        ["mobile", "Patient portal", "The same look on a phone, a tablet or a computer."],
        ["pen", "Wording you approve", "Every page is yours to check before it goes live."],
        ["search", "Easy to find", "Page titles, descriptions and structure that search engines can read."],
        ["users", "Accessible by design", "Readable text, clear labels and full keyboard use."],
      ],
    },
    related: ["/patient-portal/", "/online-weight-loss-clinic-platform/", "/pricing/"], faqs: [17, 2, 16, 9],
  },
  {
    slug: "/ai-clinical-documentation/", group: "Clinic", h1: "AI clinical documentation",
    title: "AI Clinical Documentation for Clinics | NYMO Smart AI",
    meta: "AI clinical documentation for weight management clinics. NYMO Smart AI drafts consultation notes and GP letters for your clinician to approve.",
    lead: "NYMO Smart AI drafts notes and letters. Your clinician checks, edits and approves every one.",
    step: 2,
    main: {
      h2: "A first draft, never the final word",
      p: ["Good notes protect patients and clinicians. They also pile up at the end of a long day, when the detail has started to fade.", "NYMO Smart AI prepares a draft from the dictation or the consultation. Your clinician corrects it, takes out what should stay private and approves it. Both versions stay on the record."],
      callout: "The AI does not decide who is eligible or what to prescribe. Those decisions stay with your prescribers.",
      mock: "ai",
    },
    features: {
      h2: "Less typing, the same control", items: [
        ["sparkle", "Consultation notes", "A structured draft from the appointment, ready to correct."],
        ["mail", "GP letters", "Letters that set out what was checked, discussed and decided."],
        ["doc", "Weight management templates", "Headings that match the way your service works."],
        ["pen", "You edit every word", "Change the wording, or remove details that should not be shared."],
        ["shield", "Approval on record", "Nothing is sent until a clinician approves it, with their name and the time."],
        ["history", "Both versions kept", "The draft and the approved version stay together in the audit trail."],
      ],
    },
    related: ["/clinic-software/", "/bariatric-clinic-software/", "/security-compliance-integrations/"], faqs: [12, 15, 8, 0],
  },
];

// Sitemap 13: its own layout (app/security-compliance-integrations/page.tsx)
export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Compliance, security and integrations",
  title: "Security, Compliance and Integrations | NYMO",
  meta: "Security and integrations for weight management services: UK data hosting, role-based access, audit trails, clinical safety and connected systems.",
  lead: "Assurance, data protection, access controls and connected systems, for services that will be asked to show their working.",
};

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  [SECURITY_PAGE.slug, SECURITY_PAGE.h1], ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
