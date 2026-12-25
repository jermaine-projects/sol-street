import { useMemo, useRef, useState, type FormEvent } from 'react';
import Car from './Car';
import { PACKAGES, SIZES, check, clock, days, length, pkg, price, slots, type PackageId, type SizeId } from './booking';

const long = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const FAQ = [['Do I need to be home?', 'Only to hand over the keys if we are doing the inside. For an outside wash, just leave us room to walk around the car.'], ['Do you need my water or power?', 'No. We bring both.'], ['What if it rains?', 'We message you that morning and move the visit to a day that suits you. No charge.']];

export default function App() {
  const open = useMemo(() => days(new Date()), []);
  const [p, setP] = useState<PackageId>('inside');
  const [s, setS] = useState<SizeId>('car');
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [f, setF] = useState({ name: '', phone: '', place: '' });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const book = useRef<HTMLElement>(null);
  const err = check(f), times = slots(p);
  const pick = (id: PackageId) => { setP(id); if (time !== null && !slots(id).includes(time)) setTime(null); setDone(false); };
  const go = (id?: PackageId) => { if (id) pick(id); book.current?.scrollIntoView(); };
  function submit(e: FormEvent) {
    e.preventDefault(); setTried(true);
    if (time === null || Object.keys(err).length) { requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-bad]')?.focus()); return; }
    setDone(true); book.current?.scrollIntoView();
  }
  return <>
    <p className="note">Concept page by Autonomyx Solutions. Sol Street is an invented business and bookings are not sent anywhere.</p>
    <header><nav><strong>Sol Street</strong><a href="#packages">Packages</a><a href="#questions">Questions</a><a className="btn" href="#book">Book a visit</a></nav>
      <div className="hero"><h1>Your driveway is our shop.</h1><div><p>Mobile detailing across Hemet and San Jacinto. We bring the water, the power and the polish. You keep your Saturday.</p><button className="btn dark" onClick={() => go()}>See times and prices</button></div></div><Car />
    </header>
    <section id="packages"><h2>Three ways to get it clean</h2><div className="cards">{PACKAGES.map(x => <article key={x.id}><h3>{x.name}</h3><p className="cost">${x.base}</p><p>About {length(x.mins)}. Trucks and vans cost a little more.</p><ul>{x.items.map(i => <li key={i}>{i}</li>)}</ul><button className="btn dark" onClick={() => go(x.id)}>Book {x.name}</button></article>)}</div></section>
    <section id="book" ref={book}><div className="wrap">{done && time !== null ? <div className="ok" role="status"><h2>You're set for {long(open[day])}.</h2><p>{pkg(p).name} at {clock(time)}, about {length(pkg(p).mins)}, ${price(p, s)}. You pay after the work is done.</p><p>This is a demo, so nothing was booked.</p><button className="btn" onClick={() => { setDone(false); setTried(false); setTime(null); }}>Change the booking</button></div> :
      <form onSubmit={submit} noValidate><h2>Pick a time</h2>
        <fieldset><legend>Package</legend>{PACKAGES.map(x => <label key={x.id} className="opt"><input type="radio" name="p" checked={p === x.id} onChange={() => pick(x.id)} /><span>{x.name}</span></label>)}</fieldset>
        <fieldset><legend>Vehicle</legend>{SIZES.map(x => <label key={x.id} className="opt"><input type="radio" name="s" checked={s === x.id} onChange={() => setS(x.id)} /><span>{x.name}</span></label>)}</fieldset>
        <fieldset><legend>Day</legend>{open.map((d, i) => <label key={i} className="opt"><input type="radio" name="d" checked={day === i} onChange={() => setDay(i)} /><span>{d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span></label>)}</fieldset>
        <fieldset><legend>Start time</legend>{times.map((t, i) => <label key={t} className="opt"><input type="radio" name="t" checked={time === t} onChange={() => setTime(t)} {...(tried && time === null && i === 0 ? { 'data-bad': '' } : {})} /><span>{clock(t)}</span></label>)}{tried && time === null && <b className="err">Choose a start time.</b>}</fieldset>
        <div className="fields">{([['name', 'Name', 'name', 'text'], ['phone', 'Phone', 'tel', 'tel'], ['place', 'Street or ZIP code', 'street-address', 'text']] as const).map(([k, l, ac, ty]) => <label key={k}>{l}<input id={k} type={ty} autoComplete={ac} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} aria-invalid={tried && !!err[k]} aria-describedby={`${k}-e`} {...(tried && err[k] ? { 'data-bad': '' } : {})} /><b className="err" id={`${k}-e`}>{tried && err[k]}</b></label>)}</div>
        <div className="total"><p aria-live="polite"><strong>${price(p, s)}</strong> {pkg(p).name}, about {length(pkg(p).mins)}. Pay after the work is done.</p><button className="btn dark">Request this time</button></div>
      </form>}</div></section>
    <section id="questions"><h2>Before you book</h2>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <footer><strong>Sol Street</strong><p>Monday to Saturday, 8 AM to 6 PM. Hemet and San Jacinto, California.</p><p>Design and build: Autonomyx Solutions</p></footer>
  </>;
}
