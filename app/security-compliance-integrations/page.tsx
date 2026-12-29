import { CtaBand, FaqBlock, IntegrationLogos, Page, PageHero, ProductsBlock, Related, SecHead, SecurityBlocks, Stage, TrustStrip, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { AuditScreen } from "@/components/site/Mocks";
import { PAGE_PHOTOS, SECURITY_PAGE as P } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({ path: P.slug, title: P.title, description: P.meta });
const FAQ_IDX = [8, 3, 12];

export default function Security() {
  const photo = PAGE_PHOTOS[P.slug];
  return (
    <Page path={P.slug} schema={[crumbSchema(P.slug, P.h1), faqSchema(FAQ_IDX)]}>
      <PageHero h1={P.h1} lead={P.lead} media={hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <section className="sec" aria-labelledby="s-h"><div className="wrap">
        <SecHead h2="Who can see what, and who did" id="s-h" lead="Data is held in the UK, access is controlled by role and activity is recorded in an audit trail." />
        <SecurityBlocks />
      </div></section>
      <section className="sec sec-pale" aria-labelledby="as-h"><div className="wrap">
        <SecHead h2="Independently tested and built to NHS data security standards" id="as-h" />
        <TrustStrip bare />
      </div></section>
      <section className="sec sec-dark on-dark" aria-labelledby="au-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="au-h">Clear records behind every decision</h2><p className="lead" style={{ marginTop: 18 }}>Regulators, insurers and patients may all ask how a decision was reached. NYMO keeps the checks, the decision and the person behind each one, with the date and time, so you can answer with facts.</p></div>
        <div className="reveal" style={vars({ "--d": 1 })}><Stage ry={4}><AuditScreen /></Stage></div>
      </div></section>
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead h2="Connected to the systems your clinic uses" id="int-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>
      <Related slugs={["/patient-assessments-eligibility/", "/prescribing-workflows/", "/pricing/"]} />
      <FaqBlock idx={FAQ_IDX} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
