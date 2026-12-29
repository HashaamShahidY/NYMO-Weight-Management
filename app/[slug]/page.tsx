import { notFound } from "next/navigation";
import { Icon } from "@/components/core/Icon";
import { CtaBand, Eyebrow, FaqBlock, FeatureCard, Page, PageHero, Related, SecHead, Stage, Stepper, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { MOCKS, UNSTAGED } from "@/components/site/Mocks";
import { INNER, PAGE_PHOTOS, type Block } from "@/lib/site/content";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// The 11 product pages share one template (brief: short hero, problem, workflow with screens,
// feature cards, related pages, FAQs, final call to action). Data: lib/site/content.ts.
const bySlug = (slug: string) => INNER.find((p) => p.slug === `/${slug}/`);

export const dynamicParams = false;
export function generateStaticParams() {
  return INNER.map((p) => ({ slug: p.slug.replace(/\//g, "") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = bySlug((await params).slug);
  return p ? pageMeta({ path: p.slug, title: p.title, description: p.meta }) : {};
}

function SplitBlock({ b, id, eyebrow, dark = false }: { b: Block; id: string; eyebrow?: string; dark?: boolean }) {
  const Mock = MOCKS[b.mock], flat = UNSTAGED.has(b.mock);
  return (
    <section className={`sec${dark ? " sec-dark on-dark" : ""}`} aria-labelledby={id}><div className={`wrap split${dark ? " rev" : ""}${b.mock === "ai" ? " ai-split" : ""}`}>
      <div className="prose reveal">{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}<h2 id={id}>{b.h2}</h2>
        {b.p.map((x, i) => <p key={i} className="lead" style={i === 0 ? { marginTop: 18 } : undefined}>{x}</p>)}
        {b.ticks ? <ul className="ticks">{b.ticks.map((x) => <li key={x}>{x}</li>)}</ul> : null}
        {b.callout ? <p className="callout">{b.callout}</p> : null}
        {dark ? null : <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a></div>}</div>
      <div className="reveal" style={vars({ "--d": 1 })}>{flat ? <Mock /> : <Stage ry={dark ? 4 : -4}><Mock /></Stage>}</div>
    </div></section>
  );
}

export default async function InnerPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const photo = PAGE_PHOTOS[p.slug];
  return (
    <Page path={p.slug} schema={[crumbSchema(p.slug, p.h1), faqSchema(p.faqs)]}>
      <PageHero h1={p.h1} group={p.group} lead={p.lead} media={photo && hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <SplitBlock b={p.main} id="s-h" />
      <section className="sec sec-pale" aria-labelledby="f-h"><div className="wrap">
        <SecHead h2={p.features.h2} id="f-h" />
        <div className="g3">{p.features.items.map(([icon, t, x], i) => <FeatureCard key={t} icon={icon} t={t} p={x} i={i} />)}</div>
      </div></section>
      {p.second ? <SplitBlock b={p.second} id="s2-h" dark /> : null}
      {/* The journey panel is dark too: a light gap keeps the two apart */}
      <Stepper start={p.step} withCta={false} />
      <Related slugs={p.related} />
      <FaqBlock idx={p.faqs} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
