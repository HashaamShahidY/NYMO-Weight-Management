import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiNotes, BillingScreen, BrandScreen, CheckinsScreen, OverviewPanel, PlatformHub, Portal, VerifyScreen } from "@/components/site/Mocks";
import { AUDIENCES, FEATURES, HERO_PHOTO, HOME_FAQS, HOME_PHOTO, PORTAL_LIST, SETUP, SITE } from "@/lib/site/content";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section. No medicine names, drug class names, "injections" or "jabs" here.
export const metadata = pageMeta({
  path: "/",
  title: "Weight Management Clinic Software UK | NYMO",
  description: "Software to launch and run a UK medical weight management service. Manage assessments, BMI checks, prescribing, reviews, subscriptions and pharmacy orders.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: a portrait that looks towards the headline, with the patient overview in glass beside it */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO} /> : null}
        <Net density=".3" /><Orbs />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1" className="rise">Software to launch, run and grow your <em>weight management service</em></h1>
            <p className="lead rise r2">Bring online assessments, weight and BMI checks, prescribing, pharmacy orders, patient reviews and subscriptions into one connected platform.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/clinic-software/">Explore the Platform</A></div>
            <p className="small rise r4">For UK clinics, pharmacies and online providers.</p>
          </div>
          <div className="hero-visual rise r3">
            {heroPhoto ? null : <Globe scale=".36" cx=".55" cy=".48" showLabels={false} />}
            <Stage rx={1.5} ry={-6} max={2}><OverviewPanel /></Stage>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Connected platform */}
      <section className="sec sec-pale" aria-labelledby="hub-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="hub-h">Growth gets harder when every step uses a different tool</h2>
          <p className="lead" style={mt18}>Forms arrive in one place, payments in another and pharmacy orders by email. A few dozen patients are manageable. With hundreds, reviews slip, payments fail and staff spend the day answering &ldquo;where is my order?&rdquo;</p>
          <p className="lead">NYMO keeps each patient&rsquo;s assessment, checks, prescriptions, reviews and payments on one record, so your team can take on more patients without losing sight of anyone.</p>
          <A className="link-arrow" href="/clinic-software/">See the clinic software<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage ry={-3} max={2}><PlatformHub /></Stage></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="One platform for different types of provider" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Clinic workflow */}
      <Stepper start={0} withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead h2="Everything your service needs to run each day" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <CardLink key={c.t} c={c} i={i % 3} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Built for the checks <em>regulators and patients expect</em></>} id="spec-h" />
        <div className="split"><div className="prose reveal"><h3>More than an online form</h3><p className="lead">GPhC guidance says online prescribers need to verify a patient&rsquo;s weight, height or BMI independently, not rely on a questionnaire alone. NYMO helps you record what was checked, how it was checked and who confirmed it.</p><A className="link-arrow" href="/patient-assessments-eligibility/">Explore assessments and eligibility<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><VerifyScreen id="home" /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Reviews before the next order</h3><p className="lead">Set review dates, send check-in forms and bring reported side effects to your clinical team&rsquo;s attention. The prescriber sees the latest information before deciding whether to continue.</p><A className="link-arrow" href="/medication-monitoring/">Explore monitoring and follow-up<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><CheckinsScreen /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Payments that follow clinical decisions</h3><p className="lead">A subscription should never run ahead of a prescriber. Link billing to review status, so your team can pause a plan when treatment is paused, changed or stopped.</p><A className="link-arrow" href="/subscriptions-payments/">Explore subscriptions and payments<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><BillingScreen /></Stage></div></div>
      </div></section>

      {/* 8. Patient portal */}
      <section className="sec" aria-labelledby="po-h"><div className="wrap split">
        <div className="reveal"><Portal /></div>
        <div className="prose reveal" style={d1}><h2 id="po-h">Keep patients involved between appointments</h2>
          <p className="lead" style={mt18}>Patients need to ask questions, share progress and report problems without waiting for the next call. The NYMO Patient Portal gives them one secure place to do it.</p>
          <ul className="ticks">{PORTAL_LIST.map((t) => <li key={t}>{t}</li>)}</ul>
          <A className="link-arrow" href="/patient-portal/">See the patient portal<Icon name="arrow" /></A></div>
      </div></section>

      {/* 9. White-label websites */}
      <section className="sec sec-pale" aria-labelledby="wl-h"><div className="wrap split brand-split">
        <div className="prose reveal"><h2 id="wl-h">Launch under your own name</h2>
          <p className="lead" style={mt18}>Give patients a branded website, sign-up journey and portal, with NYMO running the service behind it. You keep your brand and your patient relationships. Your team gets one system to work from.</p>
          <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a><A className="link-arrow" href="/white-label-websites/">Explore white-label websites<Icon name="arrow" /></A></div></div>
        <div className="reveal" style={d1}><BrandScreen /></div>
      </div></section>

      {/* 10. AI documentation */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Finish your notes while the consultation is still fresh</h2>
          <p className="lead" style={mt18}>NYMO Smart AI helps turn dictation and consultations into structured notes and GP letters. Templates are designed for weight management, and your clinician checks and approves every document.</p>
          <p className="callout">The AI does not decide who is eligible or what to prescribe. Those decisions stay with your prescribers.</p>
          <A className="link-arrow" href="/ai-clinical-documentation/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiNotes /></div>
      </div></section>

      {/* 11. Connected NYMO products and integrations */}
      <section className="sec sec-dark on-dark" aria-labelledby="prod-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Start with what you need and <em>add more as you grow</em></>} id="prod-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale after-dark" aria-labelledby="sg-h"><div className="wrap">
        <SecHead h2="Clear records behind every decision" id="sg-h" />
        <SecurityBlocks />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead h2="Get set up with help from a UK team" id="impl-h" />
        {hasPhoto(HOME_PHOTO) ? <figure className="group-photo reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 1240px) 94vw, 1200px" /><figcaption>We start with how your service works today.</figcaption></figure> : null}
        <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
