// NYMO Weight Management: interactive product screens with made-up patients.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: made-up patients, no medicine names anywhere, and nothing that reads as a weight
// loss result. Example weights stay steady on purpose. A status is always written in words, never colour alone.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { HUB, type MockName } from "@/lib/site/content";

const CLINIC = "Fernhill Clinic";
const DR = "Dr S. Whitlock";
const NURSE = "J. Okoye, nurse";
const PATIENT = "Angela Brooks";
const css = (o: Record<string, string | number>) => o as CSSProperties;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
type Tone = "ok" | "warn" | "info" | "grey";
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`pill pill-${tone}`}>{children}</span>;

/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: string[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => (
  <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>
);
/** Filter buttons (behaviour: data-filter on the screen, data-s on each row) */
const Filter = ({ items }: { items: [string, string][] }) => (
  <div className="seg" role="group" aria-label="Show">{items.map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
);
/** A line that can be ticked (behaviour: data-tick) */
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
/** A button with its confirmation beside it (behaviour: data-do) */
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);
const Phone = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`phone ${className}`}><div className="phone-in"><div className="phone-notch" aria-hidden="true"></div>{children}</div></div>
);

/* ---------------- 1. Patient overview: the hero screen (brief section 1) ----------------
   Four facts on one thread, in the order they happen. Choosing one shows what sits behind it (data-pick). */
const OVERVIEW: [icon: IconName, label: string, value: string, status: string, detail: string][] = [
  ["form", "Assessment", "Complete", "Consent given", "Questionnaire and consent finished on 2 March. One answer was marked for the prescriber and has been discussed."],
  ["shield", "BMI", "34.2", "Verified", `Height and weight measured on a video call on 3 March. Confirmed by ${NURSE}.`],
  ["calendar", "Next review", "1 April", "Booked", `The check-in form goes out on 25 March. ${DR} reads it before the next order.`],
  ["card", "Subscription", "Active", "After review", "Renews on 3 April, once the review is done. Your team can pause it here if treatment is paused."],
];
export function OverviewPanel() {
  const S = 1;
  return (
    <div className="ov" data-pick="">
      <div className="ov-top"><span className="ov-av" aria-hidden="true">AB</span><div><b>{PATIENT}, 44</b><small>Patient overview, example record</small></div></div>
      <ul className="ov-list">
        {OVERVIEW.map(([icon, k, v, st, detail], i) => (
          <li key={k}><button type="button" data-pick-btn={JSON.stringify({ detail })} aria-pressed={i === S}>
            <span className="ov-ic"><Icon name={icon} /></span><span className="ov-k">{k}<b>{v}</b></span><span className="ov-st"><Icon name="check" />{st}</span>
          </button></li>
        ))}
      </ul>
      <p className="ov-detail" aria-live="polite" data-out="detail">{OVERVIEW[S][4]}</p>
    </div>
  );
}

/* ---------------- 2. Verification record: the signature screen ----------------
   What the patient said beside what was checked, with the evidence and the person who confirmed it. */
type Check = { k: string; said: string; checked: string; how: string; who: string; open?: boolean };
const CHECKS: Check[] = [
  { k: "Identity", said: "Angela Brooks, born 1981", checked: "Matches", how: "Photo ID seen on a video call", who: `${NURSE}, 3 March 10:02` },
  { k: "Height", said: "168 cm", checked: "168 cm", how: "Measured on a video call", who: `${NURSE}, 3 March 10:05` },
  { k: "Weight", said: "95 kg", checked: "96.6 kg", how: "Reading seen on a video call", who: `${NURSE}, 3 March 10:07`, open: true },
];
export function VerifyScreen({ id = "vf" }: { id?: string }) {
  return (
    <div className="screen vf" data-check-rec="">
      <Bar app="Checks" meta={`${PATIENT}, 44`} />
      <div className="scr-body">
        <div className="vf-head" aria-hidden="true"><span>Patient said</span><span>What was checked</span></div>
        <ul className="vf-list">
          {CHECKS.map((c) => (
            <li key={c.k} className={c.open ? "open" : undefined} {...(c.open ? { "data-check-open": "" } : {})}>
              <div className="vf-said"><small>{c.k}</small><span className="sr">Patient said: </span><b>{c.said}</b></div>
              <span className="vf-link" aria-hidden="true"><Icon name="check" /></span>
              <div className="vf-chk"><span className="sr">Checked: </span><b>{c.checked}</b><small>{c.how}</small>
                {c.open
                  ? <><small className="vf-who" data-check-who={c.who} hidden></small><button type="button" className="mini-btn" data-check-confirm=""><Icon name="check" /><span>Confirm this check</span></button></>
                  : <small className="vf-who">{c.who}</small>}</div>
            </li>
          ))}
        </ul>
        <div className="vf-sum" data-check-sum="" aria-live="polite">
          <div><small>BMI from checked values</small><b data-check-bmi="34.2">Waiting</b></div>
          <span className="pill pill-warn" data-check-pill="">One check open</span>
        </div>
        <p className="redact-note" id={`${id}-n`}>Made-up patient and values. The prescriber remains responsible for the check.</p>
      </div>
    </div>
  );
}

/* ---------------- 3. Connected platform: five parts around one patient record ---------------- */
const HUB_AT: [number, number][] = [[50, 11], [83, 38], [72, 86], [28, 86], [17, 38]];
export function PlatformHub() {
  return (
    <div className="plat" data-hub="">
      <svg className="plat-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {HUB_AT.map(([x, y], i) => { const [a, b] = HUB_AT[(i + 1) % HUB_AT.length]; return <path key={`r${i}`} className="ring" d={`M${x} ${y} L${a} ${b}`} />; })}
        {HUB_AT.map(([x, y], i) => <path key={i} data-wire={i} className={i === 0 ? "on" : undefined} d={`M${x} ${y} L50 50`} />)}
      </svg>
      {HUB.map((h, i) => <button key={h.id} type="button" className="plat-node" style={css({ "--x": `${HUB_AT[i][0]}%`, "--y": `${HUB_AT[i][1]}%` })} data-node={i} data-line={h.line} aria-pressed={i === 0}><span className="ic"><Icon name={h.icon} /></span>{h.t}</button>)}
      <div className="plat-core">
        <span className="plat-tag">One patient record</span><b>{PATIENT}, 44</b>
        <p aria-live="polite" data-hub-line="">{HUB[0].line}</p>
      </div>
    </div>
  );
}

/* ---------------- 4. Clinic dashboard + report ---------------- */
const DASH: [string, [string, string, string][]][] = [
  ["Appointments", [["09:20", "Martin Doyle", "First consultation, video"], ["10:00", "Farah Siddiqui", "Review, room 2"], ["10:40", "Lewis Carter", "First consultation, video"], ["11:30", "Ruth Pearson", "Review, video"]]],
  ["Checks to confirm", [["Today", "Grace Holt", "Weight, evidence received"], ["Today", "Joan Whitfield", "Photo ID, clearer copy asked for"], ["Yesterday", "Lewis Carter", "Height"]]],
  ["Reviews due", [["Today", "Farah Siddiqui", "Booked, 10:00"], ["3 days late", "Tom Ashby", "Reminder sent"], ["6 days late", "Nadia Karim", "Call planned"]]],
  ["Payments to check", [["Today", "Colin Reeve", "Card expired"]]],
];
export function Dashboard() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Today" meta={CLINIC} />
      <div className="scr-body">
        <div className="dash-tiles" role="tablist" aria-label="Show">{DASH.map(([l, r], i) => <button key={l} type="button" role="tab" id={`ds-t${i}`} aria-controls={`ds-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{r.length}</b><span>{l}</span></button>)}</div>
        {DASH.map(([l, r], i) => <Panel key={l} id="ds" i={i}><table className="tbl"><caption className="sr">{l}</caption><thead className="sr"><tr><th scope="col">When</th><th scope="col">Patient</th><th scope="col">Note</th></tr></thead><tbody>{r.map((c) => <tr key={c[1]}><td>{c[0]}</td><td><b>{c[1]}</b></td><td>{c[2]}</td></tr>)}</tbody></table></Panel>)}
        <p className="redact-note">Example patients.</p>
      </div>
    </div>
  );
}
const REPORT: [string, string, [string, number, string][]][] = [
  ["Active patients", "Patients with an open plan, by month", [["Oct", 318, "318"], ["Nov", 336, "336"], ["Dec", 341, "341"], ["Jan", 372, "372"], ["Feb", 389, "389"]]],
  ["Reviews on time", "Share of reviews completed by their due date", [["Oct", 86, "86%"], ["Nov", 88, "88%"], ["Dec", 85, "85%"], ["Jan", 92, "92%"], ["Feb", 94, "94%"]]],
  ["Income", "Subscriptions and one-off payments, in thousands", [["Oct", 41, "£41k"], ["Nov", 43, "£43k"], ["Dec", 42, "£42k"], ["Jan", 47, "£47k"], ["Feb", 49, "£49k"]]],
];
export function ReportScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Service report" meta={`${CLINIC}, example`} />
      <div className="scr-body">
        <TabBar id="rp" label="Report" items={REPORT.map((r) => r[0])} />
        {REPORT.map(([k, cap, rows], i) => {
          const max = Math.max(...rows.map((r) => r[1])) * 1.15;
          return <Panel key={k} id="rp" i={i}><div className="scr-sub" style={{ marginTop: 10 }}>{cap}</div>
            <ul className="bars">{rows.map(([m, v, l]) => <li key={m} style={css({ "--v": `${(v / max) * 100}%` })}><b>{l}</b><i aria-hidden="true"></i><span>{m}</span></li>)}</ul></Panel>;
        })}
        <Do say="Report ready to download." icon="doc" ghost>Prepare monthly report</Do>
      </div>
    </div>
  );
}

/* ---------------- 5. Health questionnaire ---------------- */
export function IntakeScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Health questionnaire" meta="Martin Doyle, 52" />
      <div className="scr-body">
        <TabBar id="in" label="Questionnaire" items={["History", "In his words", "Consent"]} />
        <Panel id="in" i={0}>
          <dl className="kv rows"><div><dt>Conditions</dt><dd>High blood pressure</dd></div><div><dt>Medicines</dt><dd>Two regular medicines, listed</dd></div><div><dt>Allergies</dt><dd>None known</dd></div><div><dt>GP</dt><dd>Ashdown Surgery, happy to share</dd></div></dl>
          <p className="flag"><Icon name="alert" />For the prescriber: check both medicines before the consultation.</p>
        </Panel>
        <Panel id="in" i={1}>
          <dl className="kv rows"><div><dt>His goal</dt><dd>&ldquo;To walk up the hill with my grandson.&rdquo;</dd></div><div><dt>Tried before</dt><dd>A local programme, two years ago</dd></div><div><dt>Worries</dt><dd>Feeling judged at appointments</dd></div><div><dt>Prefers</dt><dd>Messages, not phone calls</dd></div></dl>
        </Panel>
        <Panel id="in" i={2}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Consent</span><span className="pill pill-info" data-count="">2 of 4 recorded</span></p>
            <Tick on>Use of information explained</Tick><Tick on>Checks and evidence explained</Tick><Tick>Share information with the GP</Tick><Tick>Video consultation agreed</Tick></div>
        </Panel>
        <p className="redact-note">Made-up patient.</p>
      </div>
    </div>
  );
}

/* ---------------- 6. Status trails: online journey, pharmacy order ----------------
   One pattern: a list of steps and a button that moves to the next one (behaviour: data-trail) */
type Step = [title: string, when: string];
function Trail({ steps, at, cta }: { steps: Step[]; at: number; cta: string }) {
  return (
    <div data-trail="">
      <ol className="tl">{steps.map(([t, w], i) => <li key={t} className={i < at ? "done" : i === at ? "now" : undefined}><span>{t}<small>{w}</small></span></li>)}</ol>
      <div className="scr-foot"><button type="button" className="mini-btn" data-trail-next=""><span>{cta}</span><Icon name="arrow" /></button><span className="scr-sub" aria-live="polite" data-trail-live="">Step {at + 1} of {steps.length}</span></div>
    </div>
  );
}
export function OnlineScreen() {
  return (
    <div className="screen">
      <Bar app="Online service" meta="Lewis Carter, 38" />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Where this patient is</div><Pill tone="info">Checks before a decision</Pill></div>
        <Trail at={2} cta="Move to the next step" steps={[["Signed up, questionnaire complete", "Mon, 19:42"], ["Identity checked", "Tue, 09:15"], ["Weight, height and BMI to confirm", "Evidence received"], ["Video consultation", "Booked after the checks"], ["Prescriber’s decision", "Approve, decline or ask for more"], ["Order with the pharmacy", "Only if approved"], ["First check-in", "Planned from the start"]]} />
      </div>
    </div>
  );
}
export function PharmacyScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Order 31542" meta="NYMO Rx to NYMO PMR" />
      <div className="scr-body">
        <TabBar id="ph" label="Order" items={["Status", "Pharmacist query"]} />
        <Panel id="ph" i={0}>
          <Trail at={2} cta="Update the status" steps={[["Prescription approved and signed", `${DR}, Wed 11:05`], ["Received by the pharmacy", "Wed 11:06"], ["Clinical check", "T. Rahman, pharmacist"], ["Dispensed and checked", "Two staff recorded"], ["Sent to the patient", "Tracked delivery"], ["Delivered", "Shown to the clinic and patient"]]} />
        </Panel>
        <Panel id="ph" i={1}>
          <div className="chat"><p><b>T. Rahman, pharmacist</b>Please confirm the date of the last weight check.</p><p className="me"><b>{DR}</b>3 March, on a video call. The record shows who confirmed it.</p><p><b>T. Rahman, pharmacist</b>Thank you. Clinical check complete.</p></div>
          <p className="scr-sub">The question and the answer stay with the order.</p>
        </Panel>
      </div>
    </div>
  );
}
const STOCK: [string, string, string, Tone, string][] = [["Item A", "24 on the shelf", "Mar 2028", "ok", "a"], ["Item B", "6 on the shelf", "Low, order due", "warn", "x"], ["Item C", "11 on the shelf", "Use first, May 2027", "warn", "x"], ["Item D", "18 on the shelf", "Counted today", "ok", "a"]];
export function StockScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="NYMO PMR" meta="Stock" />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Dispensary</div><Filter items={[["all", "All"], ["x", "Needs action"]]} /></div>
        <table className="tbl"><thead><tr><th scope="col">Item</th><th scope="col">Stock</th><th scope="col">Status</th></tr></thead><tbody>{STOCK.map(([n, q, e, tone, f]) => <tr key={n} data-s={f}><td><b>{n}</b></td><td>{q}</td><td><Pill tone={tone}>{e}</Pill></td></tr>)}</tbody></table>
        <Do say="Added to the next order." icon="box" ghost>Reorder item B</Do>
        <p className="redact-note">Item names are left out of this example.</p>
      </div>
    </div>
  );
}

/* ---------------- 7. Prescriber's decision + dose changes ----------------
   Approve, decline and ask are equal choices. Approve opens only when every check is recorded. */
export function DecideScreen() {
  return (
    <div className="screen dc" data-tabset="" data-decide="">
      <Bar app="Prescriber review" meta={`${PATIENT}, 44`} />
      <div className="scr-body">
        <TabBar id="dc" label="Prescriber review" items={["Checks", "History", "Medicines"]} />
        <Panel id="dc" i={0}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Before you decide</span><span className="pill pill-info" data-count="">3 of 4 recorded</span></p>
            <Tick on>Identity, weight, height and BMI checked<small>{NURSE}, 3 March</small></Tick><Tick on>Medical history read<small>One answer discussed</small></Tick><Tick on>Interactions and allergies checked<small>No alerts</small></Tick><Tick>Spoken with the patient<small>Video consultation, 4 March</small></Tick></div>
        </Panel>
        <Panel id="dc" i={1}><dl className="kv rows"><div><dt>Conditions</dt><dd>Joint pain, asthma</dd></div><div><dt>Marked answer</dt><dd>Stomach problems in the past</dd></div><div><dt>GP</dt><dd>Agreed to share</dd></div></dl></Panel>
        <Panel id="dc" i={2}><table className="tbl"><thead><tr><th scope="col">Medicine</th><th scope="col">From</th><th scope="col">Alert</th></tr></thead><tbody><tr><td>Medicine 1</td><td>GP</td><td><Pill tone="ok">None</Pill></td></tr><tr><td>Medicine 2</td><td>GP</td><td><Pill tone="ok">None</Pill></td></tr></tbody></table></Panel>
        <div className="dc-row" role="group" aria-label="Decision">
          <button type="button" data-choice="Approved. The reason is saved and the prescription can be signed." disabled><Icon name="check" />Approve</button>
          <button type="button" data-choice="Declined. The reason is saved and a message to the patient is ready to check."><Icon name="x" />Decline</button>
          <button type="button" data-choice="More information asked for. The patient has been sent your question."><Icon name="chat" />Ask for more</button>
        </div>
        <p className="dc-out" aria-live="polite" data-choice-out="" data-idle="Approve opens once every check is recorded." data-ready="Every check is recorded. The decision is yours.">Approve opens once every check is recorded.</p>
      </div>
    </div>
  );
}
const DOSES: { t: string; d: string; why: string; seen: string; by: string }[] = [
  { t: "Started", d: "4 Mar", why: "Checks complete and history discussed. Options, including not starting, were talked through.", seen: "Checks from 3 March, video consultation", by: DR },
  { t: "No change", d: "1 Apr", why: "Settling in. Mild sickness in week two, now gone.", seen: "Check-in from 25 March", by: DR },
  { t: "Held", d: "29 Apr", why: "Felt unwell on several days. Next order stopped until we have spoken.", seen: "Side effect reported on 27 April", by: DR },
  { t: "Lowered", d: "6 May", why: "Spoke by video. Agreed a lower dose and an earlier check-in.", seen: "Video review, 6 May", by: DR },
];
export function DosesScreen() {
  const S = 2;
  return (
    <div className="screen" data-pick="">
      <Bar app="Dose changes" meta={`${PATIENT}, 44`} />
      <div className="scr-body">
        <div className="steps4" role="group" aria-label="Dose change">
          {DOSES.map((x, i) => <button key={x.d} type="button" data-pick-btn={JSON.stringify({ why: x.why, seen: x.seen, by: `${x.by}, ${x.d}` })} aria-pressed={i === S}><i aria-hidden="true"></i><b>{x.t}</b><small>{x.d}</small></button>)}
        </div>
        <div aria-live="polite">
          <dl className="kv rows"><div><dt>Reason</dt><dd data-out="why">{DOSES[S].why}</dd></div><div><dt>Based on</dt><dd data-out="seen">{DOSES[S].seen}</dd></div><div><dt>Recorded by</dt><dd data-out="by">{`${DOSES[S].by}, ${DOSES[S].d}`}</dd></div></dl>
        </div>
        <p className="redact-note">Made-up patient. Medicine names and doses are left out.</p>
      </div>
    </div>
  );
}

/* ---------------- 8. Check-ins, reviews due, schedule ---------------- */
const CHECKINS: { d: string; w: string; fx: string; say: string; next: string }[] = [
  { d: "25 Mar", w: "96.4 kg, logged by patient", fx: "Mild sickness, week two", say: "It passed after a few days.", next: "Read by J. Okoye. No action needed." },
  { d: "22 Apr", w: "96.0 kg, logged by patient", fx: "None reported", say: "Sleeping better. Busy at work.", next: "Read by J. Okoye. No action needed." },
  { d: "27 Apr", w: "Not logged", fx: "Sickness on several days", say: "I have not felt right since Friday.", next: "J. Okoye called the same day. Dr Whitlock then held the next order." },
  { d: "20 May", w: "96.2 kg, logged by patient", fx: "None reported", say: "Much better, thank you.", next: "Dr Whitlock to decide what happens next." },
];
export function CheckinsScreen() {
  const S = 2;
  return (
    <div className="screen" data-pick="">
      <Bar app="Check-ins" meta={`${PATIENT}, 44`} />
      <div className="scr-body">
        <div className="steps4" role="group" aria-label="Check-in date">
          {CHECKINS.map((c, i) => <button key={c.d} type="button" className={i === 2 ? "att" : undefined} data-pick-btn={JSON.stringify({ w: c.w, fx: c.fx, say: `“${c.say}”`, next: c.next })} aria-pressed={i === S}><i aria-hidden="true"></i><b>{c.d}</b><small>{i === 2 ? "Reported early" : "Check-in"}</small></button>)}
        </div>
        <div aria-live="polite">
          <blockquote className="say" data-out="say">{`“${CHECKINS[S].say}”`}</blockquote>
          <dl className="kv rows"><div><dt>Side effects</dt><dd data-out="fx">{CHECKINS[S].fx}</dd></div><div><dt>Weight</dt><dd data-out="w">{CHECKINS[S].w}</dd></div><div><dt>What happened</dt><dd data-out="next">{CHECKINS[S].next}</dd></div></dl>
        </div>
        <p className="redact-note">Made-up patient and values.</p>
      </div>
    </div>
  );
}
const DUE: [string, string, string, Tone, string, string][] = [
  [PATIENT, "Side effect reported today", "Needs a prescriber", "warn", "c", "Check-in"], ["Tom Ashby", "3 days late", "Overdue", "warn", "o", "Four-week review"],
  ["Farah Siddiqui", "Today, 10:00", "Booked", "ok", "d", "Three-month review"], ["Ruth Pearson", "Due 18 May", "Due soon", "info", "d", "Four-week review"], ["Nadia Karim", "6 days late", "Overdue", "warn", "o", "Check-in"],
];
export function ReviewsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Reviews" meta={CLINIC} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["d", "Due"], ["o", "Overdue"], ["c", "Needs a prescriber"]]} />
        <ul className="rv">{DUE.map(([n, w, s, tone, f, r]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{r}</small></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <Do say="Reminders sent to two patients by text." icon="chat">Remind overdue patients</Do>
      </div>
    </div>
  );
}
function Schedule({ meta, points, note }: { meta: string; points: [string, string, boolean][]; note: string }) {
  return (
    <div className="screen" data-sched="">
      <Bar app="Review schedule" meta={meta} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Review points</div><span className="pill pill-info" data-sched-count="" aria-live="polite">{points.filter((p) => p[2]).length} points set</span></div>
        <div className="sch" role="group" aria-label="Review points">{points.map(([p, w, on]) => <button key={p} type="button" data-point="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><b>{p}</b><small>{w}</small></button>)}</div>
        <p className="scr-sub"><Icon name="shield" className="inl" />{note}</p>
        <Do say="Saved. New patients will follow this schedule." icon="check">Save schedule</Do>
      </div>
    </div>
  );
}
export const ScheduleScreen = () => <Schedule meta="Medical service" note="Example schedule, approved by the clinical lead. Changes are recorded." points={[["Week 2", "Message check-in", false], ["Week 4", "Form and review", true], ["Week 8", "Form and review", true], ["Month 3", "Video review", true], ["Every month", "Form and review", true]]} />;
export const PathwayScreen = () => <Schedule meta="After surgery" note="Example schedule, set by the clinical team. Changes are recorded." points={[["6 weeks", "Surgeon and dietitian", true], ["3 months", "Nurse and blood tests", true], ["6 months", "Dietitian", false], ["12 months", "Full team review", true], ["Every year", "Review and blood tests", true]]} />;

/* ---------------- 9. Bariatric team assessment ---------------- */
export function TeamScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Team assessment" meta="Colin Reeve, 49" />
      <div className="scr-body">
        <TabBar id="tm" label="Team assessment" items={["Team", "Consent", "Team decision"]} />
        <Panel id="tm" i={0}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Assessments</span><span className="pill pill-info" data-count="">3 of 5 recorded</span></p>
            <Tick on>Surgeon<small>Options discussed, notes added</small></Tick><Tick on>Physician<small>Other conditions reviewed</small></Tick><Tick on>Dietitian<small>Plan agreed for each stage</small></Tick><Tick>Psychologist<small>Appointment on Thursday</small></Tick><Tick>Specialist nurse<small>To follow</small></Tick></div>
        </Panel>
        <Panel id="tm" i={1}>
          <ol className="tl"><li className="done"><span>First conversation<small>Options, risks and the choice not to have surgery</small></span></li><li className="done"><span>Written information shared<small>Read in the portal, 12 March</small></span></li><li className="now"><span>Second conversation<small>Booked, 26 March, questions noted by the patient</small></span></li></ol>
        </Panel>
        <Panel id="tm" i={2}><p className="c-text dec">To be discussed on 2 April, once all five assessments are in. Present: to be recorded.</p><Do say="Added to the meeting on 2 April." icon="calendar">Add to team meeting</Do></Panel>
        <p className="redact-note">Made-up patient.</p>
      </div>
    </div>
  );
}

/* ---------------- 10. Subscriptions + payments ---------------- */
export function BillingScreen() {
  return (
    <div className="screen mb" data-member="" data-pay="3 May">
      <Bar app="Subscription" meta="Tom Ashby, 46" />
      <div className="scr-body">
        <div className="mb-3">
          <div><span>Plan</span><b>Monthly care</b><small>Reviews, messages and support</small><span className="pill pill-ok" data-mb-state="">Active</span></div>
          <div><span>Next payment</span><b data-mb-pay="">3 May</b><small data-mb-paynote="">Monthly, by card</small></div>
          <div className="warn"><span>Next review</span><b>Was due 24 April</b><small>Reminder sent twice</small><Pill tone="warn">Overdue</Pill></div>
        </div>
        <p className="flag"><Icon name="alert" /><span data-mb-msg="">This plan renews before the overdue review. Pause it until the review is done?</span></p>
        <div className="scr-foot"><button type="button" className="mini-btn" data-mb-toggle="" aria-pressed="false">Pause the plan</button><span className="scr-sub">Reason recorded: review overdue</span></div>
      </div>
    </div>
  );
}
const PAY: [string, string, string, Tone, string][] = [["Colin Reeve", "Card expired", "Failed", "warn", "f"], ["Farah Siddiqui", "Renewed today", "Paid", "ok", "p"], ["Tom Ashby", "Review overdue", "Paused", "grey", "h"], ["Ruth Pearson", "Renewed today", "Paid", "ok", "p"], ["Nadia Karim", "Not enough funds", "Failed", "warn", "f"]];
export function PaymentsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="NYMO Pay" meta="Renewals this week" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["f", "Failed"], ["h", "Paused"], ["p", "Paid"]]} />
        <ul className="rv">{PAY.map(([n, w, s, tone, f]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <Do say="Message sent with a secure link to update the card." icon="mail">Ask Colin for a new card</Do>
      </div>
    </div>
  );
}

/* ---------------- 11. Audit trail (security page) ---------------- */
const AUDIT: [string, string, string, string][] = [["4 Mar 11:05", "Prescription approved, reason saved", DR, "d"], ["4 Mar 10:48", "Video consultation notes added", DR, "d"], ["3 Mar 10:07", "Weight confirmed, evidence kept", NURSE, "c"], ["3 Mar 10:02", "Identity confirmed", NURSE, "c"], ["2 Mar 19:31", "Questionnaire and consent completed", "Patient", "p"]];
export function AuditScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Audit trail" meta={PATIENT} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["d", "Decisions"], ["c", "Checks"], ["p", "Patient"]]} />
        <table className="tbl"><thead><tr><th scope="col">When</th><th scope="col">What</th><th scope="col">Who</th></tr></thead>
          <tbody>{AUDIT.map(([w, t, b, s]) => <tr key={w} data-s={s}><td>{w}</td><td><b>{t}</b></td><td>{b}</td></tr>)}</tbody></table>
        <p className="scr-sub trail"><Icon name="history" className="inl" />Record last viewed by {DR}, today at 09:12</p>
      </div>
    </div>
  );
}

/* ---------------- 12. Patient portal: two phones (brief section 8) ---------------- */
const BRAND = "Fernhill";
export function Portal() {
  return (
    <div className="phones portal-phones" data-portal="">
      <Phone>
        <div className="ph-head"><b>{BRAND}</b><span>Hello, Angela</span></div>
        <div className="ph-body">
          <div className="ph-label">This week</div>
          {["Four-week check-in", "Log your weight, if you like", "Confirm your review time"].map((t) => <button key={t} type="button" className="ph-task" data-task="" aria-pressed="false"><i><Icon name="check" /></i>{t}</button>)}
          <p className="scr-sub" data-tasks-left="" aria-live="polite">3 things to do</p>
          <div className="ph-card"><div className="ph-label">Next review</div><b className="ph-appt">Wed 1 April, 18:20</b><span className="scr-sub">By video, {DR}</span></div>
          <div className="ph-msg"><Icon name="card" /><span><b>Your plan</b><small>Active, pause or cancel here</small></span></div>
        </div>
      </Phone>
      <Phone className="ph-2">
        <div className="ph-head"><b>Care team</b><span>We reply in working hours</span></div>
        <div className="ph-body">
          <div className="chat"><p className="me"><b>You</b>I felt sick on Tuesday. Should I mention it at my review?</p><p><b>Jo, nurse</b>Thank you for telling us. Please add it here now, so {DR} can read it today.</p></div>
          <button type="button" className="mini-btn ph-btn" data-do="Sent. A clinician will read this today."><Icon name="alert" /><span>Report a side effect</span></button>
          <p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p>
          <div className="ph-card"><div className="ph-label">Your next order</div><b className="ph-appt">After your review</b><span className="scr-sub">{DR} decides first</span></div>
        </div>
      </Phone>
    </div>
  );
}

/* ---------------- 13. White-label: one made-up brand on a website and a phone (brief section 9) ---------------- */
const BRANDS: [string, string, string][] = [["Fern", "#1F5743", "#E3EFE8"], ["Berry", "#7A2E4A", "#F6E8ED"], ["Ocean", "#1E4E6E", "#E4EDF3"], ["Clay", "#8A4326", "#F6EAE3"]];
export function BrandScreen() {
  return (
    <div className="brand-mock" data-brand="" style={css({ "--b": BRANDS[0][1], "--bs": BRANDS[0][2] })}>
      <div className="brand-pick" role="group" aria-label="Clinic colour">{BRANDS.map(([n, c, s], i) => <button key={n} type="button" data-c={c} data-soft={s} aria-pressed={i === 0}><i style={{ background: c }} aria-hidden="true"></i>{n}</button>)}</div>
      <div className="brand-duo">
        <div className="browser site-mock"><div className="browser-bar"><i></i><i></i><i></i><span>fernhill.example</span></div>
          <div className="site-in"><div className="site-nav"><b><i aria-hidden="true">F</i>{BRAND}</b><span>How it works</span><span>Our team</span><span>Sign in</span></div>
            <div className="site-hero"><strong>Care that starts by listening</strong><p>Weight management with clinicians who take the time to know you.</p><span className="site-btn">See if we can help</span></div>
            <div className="site-row"><div><b>Tell us about you</b><small>A short form, at your pace</small></div><div><b>Meet your clinician</b><small>By video or in person</small></div><div><b>Stay in touch</b><small>Reviews and messages</small></div></div></div></div>
        <Phone className="brand-phone">
          <div className="ph-head"><b>{BRAND}</b><span>Step 2 of 4</span></div>
          <div className="ph-body">
            <div className="ph-prog" aria-hidden="true"><i></i></div>
            <b className="ph-q">How would you like us to contact you?</b>
            <span className="ph-opt on">Message me</span><span className="ph-opt">Call me</span>
            <span className="site-btn">Next</span>
          </div>
        </Phone>
      </div>
    </div>
  );
}

/* ---------------- 14. AI documentation: the draft beside the approved note (brief section 10) ---------------- */
export function AiNotes() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Consultation note</div><Pill tone="grey">Draft</Pill></div>
          <div className="letter">
            <p data-line="1"><b>Reason</b> Four-week review by video.</p>
            <p data-line="2"><b>Patient says</b> She is <s>doing brilliantly</s> managing, with sickness on two days.</p>
            <p data-line="3"><b>Checked</b> Weight <s>about 96 kg</s> 96.2 kg, seen on the call.</p>
            <p data-line="4"><s>She mentioned a family matter.</s></p>
            <p data-line="5"><b>Plan</b> {DR} to decide before the next order.</p>
          </div>
          <p className="scr-sub"><Icon name="pen" className="inl" />Crossed out: removed by the clinician.</p>
        </div>
      </div>
      <div className="screen ai-final">
        <Bar app="Approved version" meta="1 April" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Consultation note</div><span className="pill pill-ok" data-ai-state="">Approved</span></div>
          <div className="letter">
            <p data-line="1"><b>Reason</b> Four-week review by video.</p>
            <p data-line="2"><b>Patient says</b> She is managing, with sickness on two days.</p>
            <p data-line="3"><b>Checked</b> Weight 96.2 kg, seen on the call.</p>
            <p data-line="5"><b>Plan</b> {DR} to decide before the next order.</p>
          </div>
          <div className="stamp" data-approved=""><Icon name="shield" /><div><b>Approved by {DR}</b><small><span data-approved-time="">1 April, 18:46</span>, saved to the record</small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Try the approval</button></div>
          <div className="ai-tools" hidden data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve note</span></button><span className="scr-sub">Nothing is saved until {DR} approves it.</span></div>
        </div>
      </div>
    </div>
  );
}

export const MOCKS: Record<MockName, () => ReactNode> = {
  verify: () => <VerifyScreen />, dash: Dashboard, report: ReportScreen, intake: IntakeScreen, online: OnlineScreen, decide: DecideScreen, doses: DosesScreen,
  checkins: CheckinsScreen, reviews: ReviewsScreen, schedule: ScheduleScreen, billing: BillingScreen, payments: PaymentsScreen, pharmacy: PharmacyScreen,
  stock: StockScreen, team: TeamScreen, pathway: PathwayScreen, portal: Portal, brand: BrandScreen, ai: AiNotes, audit: AuditScreen,
};
/** Phones, websites and side-by-side documents sit flat; every other screen floats on the 3D stage */
export const UNSTAGED = new Set<MockName>(["portal", "ai", "brand"]);
