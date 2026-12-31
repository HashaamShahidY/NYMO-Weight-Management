import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { FaqBlock, Net, Orbs, Page, crumbSchema, faqSchema } from "@/components/core/Sections";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/book-a-demo/",
  title: "Book a Demo | NYMO Weight Management",
  description: "Book a demo of NYMO Weight Management, software for UK clinics, pharmacies and online providers. Call 0330 088 7169 or send your details.",
});

const FAQ_IDX = [0, 1, 9];

type FieldProps = { id: string; label: string; type: string; ac: string; ph: string; inputMode?: "tel" };
function Field({ id, label, type, ac, ph, inputMode }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} autoComplete={ac} required aria-describedby={`${id}-err`} placeholder={ph} inputMode={inputMode} />
      <p className="err" id={`${id}-err`}><Icon name="alert" className="inl" /><span></span></p>
    </div>
  );
}

export default function BookDemo() {
  return (
    <Page path="/book-a-demo/" demoPage schema={[crumbSchema("/book-a-demo/", "Book a demo"), faqSchema(FAQ_IDX)]}>
      <section className="phero demo on-dark" aria-labelledby="h1"><Net density=".35" /><Orbs /><div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">Book a demo</li></ol></nav>
          <h1 id="h1" className="rise">See your service <em>running in NYMO</em></h1>
          <p className="lead rise r2">Tell us whether you are launching, replacing old software or joining up separate tools. We will show you how your service would run in NYMO.</p>
          <ul className="tick-chips rise r3">{["Clinics and pharmacies", "New or growing services", "Made-up patient data only", "UK-based team"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          <ol className="next-steps rise r3">
            <li><span><b>Send your details</b>Four fields and one tick box. No codes to enter.</span></li>
            <li><span><b>We call you</b>A member of our UK team calls to find a time that suits you.</span></li>
            <li><span><b>Your demo</b>We follow one made-up patient through NYMO, from sign-up to a prescriber’s decision and review.</span></li>
          </ol>
          <div className="call-box rise r4"><span className="ic"><Icon name="phone" /></span><div><small>Prefer to talk now?</small><a href={`tel:${SITE.tel}`} data-loc="demo-page">{SITE.phone}</a></div></div>
        </div>
        <div className="form-card rise r2">
          <h2 data-intent-text='{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}'>Book a demo</h2>
          {/* data-endpoint receives the form; data-checks answers the phone, email and robot checks. Next API routes here, PHP in the WordPress theme */}
          {/* method="post": if the script never loads, details must not end up in the page address. The action is
              this page, never /thank-you/: without the script nothing is sent, so nobody may be thanked */}
          <noscript><p className="form-warn form-warn-text">This form needs JavaScript, so we cannot receive your details here. Please call us on <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p></noscript>
          <form data-demo-form="" noValidate data-endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/enquiry/"} data-checks={process.env.NEXT_PUBLIC_FORM_CHECKS ?? "/api/form/"} method="post" action="/book-a-demo/">
            <div className="err-summary" tabIndex={-1} role="alert"><b>There is a problem</b><ul></ul></div>
            <Field id="name" label="Full name" type="text" ac="name" ph="Dr Alex Morgan" />
            <Field id="business" label="Business name" type="text" ac="organization" ph="Your clinic or pharmacy" />
            <Field id="phone" label="Telephone number" type="tel" ac="tel" ph="07700 900123" inputMode="tel" />
            <Field id="email" label="Email address" type="email" ac="email" ph="alex@yourclinic.co.uk" />
            <p className="field-hint" data-email-hint="" role="status" hidden>Did you mean <button type="button"></button>?</p>
            {["website", "source_page", "source_button", "intent", "campaign", "package"].map((n) => <input key={n} type="hidden" name={n} />)}
            {/* A trap for spam programs: people cannot see or reach it */}
            <div className="trap" aria-hidden="true"><label htmlFor="extra_details">Leave this empty</label><input id="extra_details" name="extra_details" type="text" tabIndex={-1} autoComplete="off" /></div>
            <div className="field">
              <div className="captcha" data-captcha="" data-state="idle">
                <label htmlFor="human"><span className="captcha-box"><input id="human" type="checkbox" required aria-describedby="human-err" /><i aria-hidden="true"><Icon name="check" /></i></span>I am not a robot</label>
                <span className="captcha-note" role="status" data-captcha-note=""></span>
                <Icon name="shield" />
              </div>
              <p className="err" id="human-err"><Icon name="alert" className="inl" /><span></span></p>
            </div>
            {/* off until lib/core/behaviour.js is ready to send, so an early click cannot lose the details */}
            <div className="form-foot"><button type="submit" className="btn btn-primary" disabled><span>Send my details</span><Icon name="arrow" /></button>
              <p className="privacy-note"><Icon name="lock" /><span>We only use your details to contact you about NYMO. See our <A href="/privacy-policy/">privacy policy</A> and <A href="/terms/">website terms</A>.</span></p></div>
          </form>
        </div>
      </div></section>
      <FaqBlock idx={FAQ_IDX} h2="Before you book" />
    </Page>
  );
}
