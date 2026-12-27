import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AnimatedIcon } from '@lottiefiles/generative-icons-react'
import type { IconHandle } from '@lottiefiles/generative-icons-runtime'
import stethoscopeIcon, { src as stethoscopeSrc } from './generative-icons/stethoscope.mjs'
import {
  Activity, ArrowRight, ArrowUpRight, Baby, Bone, Brain, CalendarDays, Check,
  ChevronDown, Copy, Droplets, HeartHandshake, HeartPulse, MapPin, Menu,
  MessageCircleHeart, Microscope, PersonStanding, Phone, Pill, Salad, Search,
  Siren, Sparkles, Stethoscope, UsersRound, X,
} from 'lucide-react'
import { siteData } from './siteData'

const D = siteData as any
const departments: any[] = D.departments
const doctors: any[] = D.doctors
const navigation = [['about', 'About Us'], ['departments', 'Departments'], ['doctors', 'Our Doctors'], ['contact', 'Contact']]
const department = (id: string) => departments.find((entry) => entry.id === id)
const docsFor = (id: string) => doctors.filter((doc) => doc.dept.includes(id))
const tel = (number: string) => `tel:${number.replace(/-/g, '')}`
const pageIcons: Record<string, any> = {
  woman: HeartPulse,
  baby: Baby,
  stethoscope: Stethoscope,
  stomach: Activity,
  sparkles: Sparkles,
  bone: Bone,
  brain: Brain,
  droplets: Droplets,
  'person-standing': PersonStanding,
  salad: Salad,
  'message-circle-heart': MessageCircleHeart,
  'heart-handshake': HeartHandshake,
  'calendar-check': CalendarDays,
  phone: Phone,
  siren: Siren,
  users: UsersRound,
}
const stepIcons: Record<string, any> = { phone: Phone, stethoscope: Stethoscope, microscope: Microscope, pill: Pill }

function BookingDialog({ dialog, specialty }: { dialog: RefObject<HTMLDialogElement | null>; specialty: string }) {
  const [copied, setCopied] = useState('')
  const copyNumber = async (number: string) => {
    try { await navigator.clipboard.writeText(number); setCopied(number) }
    catch { setCopied('unavailable') }
  }
  return <dialog ref={dialog} className="booking-dialog" aria-labelledby="booking-title" onClick={(event) => { if (event.target === dialog.current) dialog.current?.close() }}>
    <div className="booking-sheet">
      <button type="button" className="dialog-close" aria-label="Close appointment dialog" onClick={() => dialog.current?.close()}><X size={20} /></button>
      <span className="dialog-icon"><Phone size={22} /></span>
      <p className="route-kicker">Appointments</p>
      <h2 id="booking-title">Book your appointment by phone</h2>
      <p>{specialty ? <>Call reception and ask for <strong>{specialty}</strong>. They will confirm the date and time.</> : 'Tell reception which doctor you would like to see, or describe what you need help with.'}</p>
      {D.phones.map((number: string) => <div className="booking-number" key={number}>
        <a href={tel(number)}><span className="booking-number-icon"><Phone size={17} /></span>{number}</a>
        <button type="button" className={copied === number ? 'booking-copied' : ''} onClick={() => copyNumber(number)}>{copied === number ? <Check size={16} /> : <Copy size={16} />}{copied === number ? 'Copied' : 'Copy'}</button>
      </div>)}
      <p className="booking-status" role="status"><Siren size={16} />{copied === 'unavailable' ? 'Copy is unavailable here. Please use the phone number above.' : 'For an emergency, come straight to the hospital. No appointment is required.'}</p>
    </div>
  </dialog>
}

function Header({ page, openBooking }: { page: string; openBooking: (specialty?: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => setMenuOpen(false), [page])
  const current = department(page) ? 'departments' : page
  return <>
    <div className="imc-topline"><div className="imc-nav-wrap"><a href="#emergency"><i />Emergency open 24 hours a day</a><div>{D.phones.map((number: string) => <a key={number} href={tel(number)}><Phone size={15} />{number}</a>)}</div></div></div>
    <header className="imc-header" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false) }}>
      <div className="imc-nav-wrap">
        <a className="imc-brand" href="#home" aria-label="Islamabad Medical Center home"><img src="/images/imc-logo.png" alt="" /><span>Islamabad<br />Medical Center</span></a>
        <button type="button" className="imc-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="main-navigation" className={menuOpen ? 'imc-nav imc-nav-open' : 'imc-nav'} aria-label="Main navigation">
          {navigation.map(([id, label]) => id === 'departments' ? <div className="imc-nav-group" key={id}>
            <a className="imc-nav-departments" href="#departments" aria-current={current === id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}<ChevronDown size={15} /></a>
            <div className="imc-dept-menu"><div className="imc-dept-menu-inner" aria-label="Medical departments">
              {departments.map((entry) => { const Icon = pageIcons[entry.icon] ?? Stethoscope; return <a href={`#${entry.id}`} key={entry.id} onClick={() => setMenuOpen(false)}><span><Icon size={17} /></span><span><strong>{entry.short}</strong><small>{entry.line}</small></span><ArrowRight size={15} /></a> })}
              <a className="imc-dept-menu-all" href="#departments" onClick={() => setMenuOpen(false)}>View all departments <ArrowRight size={16} /></a>
            </div></div>
          </div> : <a key={id} href={`#${id}`} aria-current={current === id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="imc-mobile-emergency" href="#emergency" onClick={() => setMenuOpen(false)}>Emergency care</a>
        </nav>
        <div className="imc-header-actions">
          <a className="imc-emergency-link" href="#emergency"><Siren size={17} />Emergency</a>
          <button type="button" className="imc-header-cta" onClick={() => openBooking()}>Call to book <ArrowUpRight size={16} /></button>
        </div>
      </div>
    </header>
  </>
}

function PageHeading({ title, text, tone = 'blue', icon = 'heart-handshake', children }: { title: string; text: string; tone?: string; icon?: string; children?: ReactNode }) {
  const Icon = pageIcons[icon] ?? HeartHandshake
  return <section className={`route-head route-head-${tone}`}><div className="route-width route-head-inner"><div><p className="route-kicker">Islamabad Medical Center <span>·</span> G-10 Markaz</p><h1 tabIndex={-1}>{title}</h1><p className="route-lead">{text}</p>{children && <div className="route-actions">{children}</div>}</div><span className="route-mark" aria-hidden="true"><Icon size={74} strokeWidth={1.35} /></span></div></section>
}

function VisitPanel() {
  return <aside className="visit-panel"><p className="route-kicker">Visit us</p><h2>We’re in G-10 Markaz.</h2><p className="visit-address">{D.address}</p><dl><div><dt>Clinics</dt><dd>Open every day. Timings vary by doctor, so please call first.</dd></div><div><dt>Emergency</dt><dd>Open 24 hours a day, seven days a week.</dd></div><div><dt>Parking</dt><dd>Available for patients and visitors.</dd></div></dl><a className="imc-button" href={D.map} target="_blank" rel="noreferrer"><MapPin size={17} />Get directions <ArrowUpRight size={16} /></a></aside>
}

function FaqList({ items = D.faqs }: { items?: string[][] }) {
  return <div className="route-faqs">{items.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span className="route-faq-toggle"><ChevronDown size={17} /></span></summary><p>{answer}</p></details>)}</div>
}

function DoctorList({ list, onBook }: { list: any[]; onBook: (name?: string) => void }) {
  return <div className="route-doctors">{list.map((doc) => <button type="button" className="route-doctor" key={doc.name} onClick={() => onBook(doc.name)}><span className="route-avatar">{doc.name.replace(/^Dr\s+/, '').split(' ').map((part: string) => part[0]).slice(0, 2).join('')}</span><span><strong>{doc.name}</strong><small>{doc.role}</small></span><span className="route-doctor-arrow"><ArrowUpRight size={17} /></span></button>)}</div>
}

function DepartmentStack({ onBook }: { onBook: (specialty?: string) => void }) {
  const featured = departments.filter((entry) => entry.lead)
  const other = departments.filter((entry) => !entry.lead)
  return <><div className="route-dept-stack">{featured.map((entry, index) => <a className={`route-dept-card ${index % 2 ? 'route-dept-reverse' : ''}`} href={`#${entry.id}`} key={entry.id}>
    <span className="route-dept-face"><span className="route-dept-image"><img src={`/images/${entry.id}.jpg`} alt={`${entry.name} at Islamabad Medical Center`} loading="lazy" /></span></span>
    <span className="route-dept-copy"><span className="route-kicker">Department {String(index + 1).padStart(2, '0')}</span><strong>{entry.name}</strong><span>{entry.long}</span><span className="route-dept-more">Explore department <ArrowRight size={17} /></span></span>
  </a>)}</div><div className="route-other-depts">{other.map((entry) => { const Icon = pageIcons[entry.icon] ?? Stethoscope; return <a href={`#${entry.id}`} key={entry.id}><span><Icon size={20} /></span><div><strong>{entry.short}</strong><small>{entry.line}</small></div><ArrowRight size={17} /></a> })}<button type="button" onClick={() => onBook()}><span><Phone size={20} /></span><div><strong>Not sure where to start?</strong><small>Call reception and describe your concern.</small></div><ArrowRight size={17} /></button></div></>
}

function SymptomFinder({ onBook }: { onBook: (specialty?: string) => void }) {
  const [who, setWho] = useState(0)
  const [item, setItem] = useState(0)
  const group = D.finder[who]
  const selected = group.items[item]
  const result = department(selected[1])
  const suggested = docsFor(result.id)
  return <section className="route-finder" id="finder"><div className="route-width route-finder-inner"><div className="route-finder-intro"><p className="route-kicker">Start here</p><h2>Select your symptoms to find the right doctor</h2><p>Choose who needs care, then the main concern. We will recommend a department and its doctors.</p><p className="route-urgent-note">For chest pain, difficulty breathing or heavy bleeding, come straight to emergency.</p></div><div className="route-finder-box">
    <label className="route-finder-label">Who needs care?</label><div className="route-switch" role="group" aria-label="Who needs care">{D.finder.map((option: any, index: number) => <button key={option.who} type="button" aria-pressed={who === index} onClick={() => { setWho(index); setItem(0) }}>{option.who}</button>)}</div>
    <label className="route-finder-label">What is the main concern?</label><div className="route-symptoms" role="group" aria-label="Choose a concern">{group.items.map(([label]: string[], index: number) => <button key={label} type="button" aria-pressed={item === index} onClick={() => setItem(index)}>{label}</button>)}</div>
    <div className="route-recommendation" aria-live="polite"><div><span>Suggested department</span><h3>{result.short}</h3><p>{suggested.map((doc: any) => doc.name).join(' · ')}</p></div><button type="button" aria-label={`Call to ask about ${result.short}`} onClick={() => onBook(result.short)}><Phone size={18} /></button></div>
  </div></div></section>
}

function HomePage({ onBook }: { onBook: (specialty?: string) => void }) {
  const icon = useRef<IconHandle | null>(null)
  return <>
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero-photo"><img src="/images/imc-consultation.png" alt="A doctor talking with a mother and daughter at Islamabad Medical Center" /><p>Compassionate care backed by experienced physicians, diagnostic services, and treatment plans for every stage of life.</p>
        <a className="home-hero-hours" href="#emergency" aria-label="Emergency open every day, 24 hours. View emergency care" onMouseEnter={() => icon.current?.play()} onFocus={() => icon.current?.play()}><span><AnimatedIcon onReady={(handle) => { icon.current = handle }} icon={stethoscopeIcon} src={stethoscopeSrc} size={18} color="#271a89" variant="outline" weight={2} motion="strong" theme="light" /></span><strong>24/7<small>Emergency care</small></strong><ArrowUpRight size={18} /></a>
      </div>
      <div className="home-hero-panel"><p className="home-location">Islamabad Medical Center <span>·</span> G-10 Markaz</p><h1 id="hero-title" tabIndex={-1}>Medical care for every member of your family.</h1></div>
      <aside className="home-booking-card">
        <div className="home-booking-form">
          <span className="home-booking-field-label">Appointment Line</span>
          <a className="home-booking-field" href={tel(D.phones[0])}><Phone size={17} />{D.phones[0]}</a>
          <span className="home-booking-field-label">Alternate Line</span>
          <a className="home-booking-field" href={tel(D.phones[1])}><Phone size={17} />{D.phones[1]}</a>
          <button type="button" className="home-book-submit" onClick={() => onBook()}>Call to book an appointment</button>
          <a className="home-booking-finder" href="#finder"><Search size={18} />Find by symptom</a>
        </div>
      </aside>
    </section>
    <section className="home-trustbar"><div className="route-width home-trustbar-grid">
      <div className="home-trust-card"><span><Stethoscope size={22} /></span><div><strong>11 departments</strong><small>General and specialist care</small></div></div>
      <div className="home-trust-card home-trust-highlight"><span><Microscope size={22} /></span><div><strong>Laboratory and pharmacy</strong><small>In the same building</small></div></div>
      <div className="home-trust-card"><span><CalendarDays size={22} /></span><div><strong>Clinics open every day</strong><small>Call to confirm timings</small></div></div>
    </div></section>
    <SymptomFinder onBook={onBook} />
    <section className="route-section route-home-services"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Our services</p><h2>Complete healthcare under one roof.</h2></div><a className="route-text-link" href="#departments">Explore all departments <ArrowRight size={17} /></a></div><DepartmentStack onBook={onBook} /></div></section>
    <section className="route-section route-about-home"><div className="route-width route-about-home-grid"><img src="/images/consult.jpg" alt="A doctor completing a consultation at Islamabad Medical Center" loading="lazy" /><div><p className="route-kicker">Who we are</p><h2>Patients are family.</h2><p>We aim to listen with respect, explain each diagnosis in clear language and discuss the next steps before treatment begins. Our hospital brings outpatient consultations, diagnostics and 24-hour emergency care together in G-10 Markaz.</p><div className="route-stat-row"><span><strong>18</strong>doctors and specialists</span><span><strong>24/7</strong>emergency care</span></div><a className="route-text-link" href="#about">More about our hospital <ArrowRight size={17} /></a></div></div></section>
    <section className="route-section route-onsite"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Same building</p><h2>Diagnostics and pharmacy, under one roof.</h2></div></div><div className="route-onsite-grid">{D.onSite.map(([, title, copy]: string[]) => <article key={title}><img src={`/images/${title.toLowerCase()}.jpg`} alt={`${title} at Islamabad Medical Center`} loading="lazy" /><div><span className="route-kicker">On-site service</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
    <section className="route-section home-why"><div className="route-width home-why-grid">
      <div className="home-why-photos">
        <div className="home-why-photo"><img src="/images/building.jpg" alt="Islamabad Medical Center building signage" loading="lazy" /><span className="home-why-tag"><MapPin size={14} />G-10 Markaz, Islamabad</span></div>
        <div className="home-why-photo"><img src="/images/entrance.jpg" alt="Entrance and doctor directory at Islamabad Medical Center" loading="lazy" /></div>
      </div>
      <div className="home-why-copy"><p className="route-kicker">Care that fits real life</p><h2>Why families choose our hospital.</h2><div className="route-why-grid">{D.why.map(([iconName, title, copy]: string[], index: number) => <article key={title} className={index % 2 ? 'route-why-alt' : ''}><span>{iconName === 'wallet' ? <Pill /> : iconName === 'house' ? <MapPin /> : iconName === 'calendar-days' ? <CalendarDays /> : <HeartHandshake />}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div>
    </div></section>
    <section className="route-section route-process"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Your visit</p><h2>What to expect at your visit</h2></div></div><ol>{D.steps.map(([icon, title, copy]: string[]) => { const Icon = stepIcons[icon] ?? Phone; return <li key={title}><span className="route-step-icon"><Icon size={26} /></span><div><h3>{title}</h3><p>{copy}</p></div></li> })}</ol></div></section>
    <section className="route-section route-team"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Our specialists</p><h2>Meet the people caring for you.</h2></div><a className="route-text-link" href="#doctors">View all 18 doctors <ArrowRight size={17} /></a></div><DoctorList list={doctors.slice(0, 4)} onBook={onBook} /></div></section>
    <EmergencyBand onBook={onBook} />
    <section className="route-section"><div className="route-width route-home-bottom"><div><p className="route-kicker">Good to know</p><h2>Questions, answered.</h2><FaqList items={D.faqs.slice(0, 5)} /></div><VisitPanel /></div></section>
    <section className="home-closing"><img src="/images/imc-consultation.png" alt="A doctor meeting with a family at Islamabad Medical Center" loading="lazy" /><div><span className="home-section-tag">We’re here for your family</span><h2>Good care begins with a conversation.</h2><p>Tell reception what you need and they’ll help you choose a doctor.</p><button type="button" className="home-closing-call" onClick={() => onBook()}><Phone size={17} />Call to book an appointment <ArrowUpRight size={17} /></button></div></section>
  </>
}

function EmergencyBand({ onBook }: { onBook: (specialty?: string) => void }) {
  return <section className="route-emergency-band"><div className="route-width"><div><p className="route-kicker">Here when it matters</p><h2>Emergency care, day and night.</h2><p>Our emergency department is open throughout the year, including public holidays. No appointment is required.</p><div className="route-actions"><button type="button" className="imc-button imc-button-light" onClick={() => onBook('the emergency department')}><Phone size={17} />Call now</button><a href="#emergency">When to come to emergency <ArrowRight size={17} /></a></div></div><div className="route-emergency-note"><span className="route-emergency-icon"><Siren size={22} /></span><strong>Open 24 hours a day</strong><span>For an emergency, come directly to the hospital.</span></div></div></section>
}

function AboutPage({ onBook }: { onBook: (specialty?: string) => void }) {
  return <><PageHeading title="About Islamabad Medical Center" text="A hospital providing outpatient consultations, diagnostic services and 24-hour emergency care. It serves patients of all ages in G-10 Markaz." tone="sky" icon="heart-handshake"><a className="imc-button imc-button-light" href="#doctors">Meet our doctors <ArrowRight size={17} /></a></PageHeading>
    <section className="route-section"><div className="route-width"><div className="route-about-feature"><img src="/images/consult.jpg" alt="A doctor writing a prescription during a consultation" /><div><p className="route-kicker">Our guiding principle</p><h2>Patients are family.</h2><p>We aim to listen to every patient with respect, explain each diagnosis in clear language and discuss the next steps before treatment begins.</p></div></div><div className="route-two-copy"><article><p className="route-kicker">Care in one place</p><h2>Our services</h2><p>Consultation rooms, a laboratory, ultrasound, ECG, radiology and a pharmacy are located in the same building. Patients can consult a doctor, complete many tests and collect their medicines during one visit.</p></article><article><p className="route-kicker">Here to help</p><h2>Our medical team</h2><p>General physicians, gynaecologists and paediatricians work with specialists in gastroenterology, dermatology, rheumatology, neurosurgery and urology. Physiotherapists, a clinical dietitian and a clinical psychologist work alongside them.</p></article></div></div></section>
    <OnSiteSection /><WhySection /><ProcessSection /><section className="route-section"><div className="route-width route-home-bottom"><div><p className="route-kicker">Appointments</p><h2>We’ll help you choose a doctor.</h2><p>Call reception and describe what you need. The team can suggest a department and confirm a visit time.</p><button type="button" className="imc-button" onClick={() => onBook()}><Phone size={17} />Call to book</button></div><VisitPanel /></div></section></>
}

function OnSiteSection() {
  return <section className="route-section route-onsite route-tinted"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Same building</p><h2>Laboratory and pharmacy on site.</h2></div><p>Complete your tests and collect your medicines before you go home.</p></div><div className="route-onsite-grid">{D.onSite.map(([, title, copy]: string[]) => <article key={title}><img src={`/images/${title.toLowerCase()}.jpg`} alt={`${title} at Islamabad Medical Center`} loading="lazy" /><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
}

function WhySection() {
  return <section className="route-section"><div className="route-width"><div className="route-about-feature route-why-feature"><div><p className="route-kicker">Why families choose us</p><h2>Thoughtful care in one familiar place.</h2><div className="route-why-grid">{D.why.map(([, title, copy]: string[]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></div><img src="/images/building.jpg" alt="Islamabad Medical Center building" loading="lazy" /></div></div></section>
}

function ProcessSection() {
  return <section className="route-section route-process route-tinted"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Your visit</p><h2>What to expect at your visit.</h2></div></div><ol>{D.steps.map(([icon, title, copy]: string[]) => { const Icon = stepIcons[icon] ?? Phone; return <li key={title}><span className="route-step-icon"><Icon size={26} /></span><div><h3>{title}</h3><p>{copy}</p></div></li> })}</ol></div></section>
}

function DepartmentsPage({ onBook }: { onBook: (specialty?: string) => void }) {
  return <><PageHeading title="Our medical departments" text="Select a department to read about the conditions treated and the doctors available. If you are unsure where to begin, call us for guidance." tone="teal" icon="stethoscope" /><section className="route-section"><div className="route-width"><DepartmentStack onBook={onBook} /></div></section><SymptomFinder onBook={onBook} /><ContactBand onBook={onBook} /></>
}

function DepartmentPage({ entry, onBook }: { entry: any; onBook: (specialty?: string) => void }) {
  const clinicians = docsFor(entry.id)
  return <><PageHeading title={entry.name} text={entry.intro} tone={entry.color} icon={entry.icon}><button type="button" className="imc-button imc-button-light" onClick={() => onBook(entry.short)}><Phone size={17} />Call to book</button><a className="imc-text-light" href="#departments">All departments <ArrowRight size={17} /></a></PageHeading>
    <section className="route-section"><div className="route-width route-department-detail"><div><p className="route-kicker">When to consult</p><h2>Talk to {entry.who} about</h2><ul className="route-reasons">{entry.reasons.map((reason: string) => <li key={reason}><Check size={19} />{reason}</li>)}</ul>{entry.urgent && <p className="route-alert"><Siren size={20} />{entry.urgent} <a href="#emergency">See emergency signs</a></p>}</div><div><p className="route-kicker">Our specialists</p><h2>{clinicians.length > 1 ? 'Your doctors and specialists' : 'Your specialist'}</h2><DoctorList list={clinicians} onBook={onBook} /></div></div></section><ContactBand onBook={onBook} specialty={entry.short} /><section className="route-section"><div className="route-width"><div className="route-section-heading"><div><p className="route-kicker">Explore more</p><h2>Other departments.</h2></div></div><div className="route-other-depts">{departments.filter((other) => other.id !== entry.id).map((other) => { const Icon = pageIcons[other.icon] ?? Stethoscope; return <a href={`#${other.id}`} key={other.id}><span><Icon size={20} /></span><div><strong>{other.short}</strong><small>{other.line}</small></div><ArrowRight size={17} /></a> })}</div></div></section></>
}

function Dropdown({ value, onChange, options, ariaLabel }: { value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; ariaLabel: string }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDocClick = (event: MouseEvent) => { if (root.current && !root.current.contains(event.target as Node)) setOpen(false) }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDocClick); document.removeEventListener('keydown', onKey) }
  }, [open])
  const current = options.find((option) => option.value === value)
  return <div className="dropdown" ref={root}>
    <button type="button" className="dropdown-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel} onClick={() => setOpen((isOpen) => !isOpen)}>
      <span>{current?.label ?? ariaLabel}</span><ChevronDown size={16} className={open ? 'dropdown-chevron dropdown-chevron-open' : 'dropdown-chevron'} />
    </button>
    {open && <ul className="dropdown-panel" role="listbox" aria-label={ariaLabel}>
      {options.map((option) => <li key={option.value} role="presentation">
        <button type="button" role="option" aria-selected={option.value === value} className={option.value === value ? 'dropdown-option dropdown-option-active' : 'dropdown-option'} onClick={() => { onChange(option.value); setOpen(false) }}>
          <span className="dropdown-option-check">{option.value === value && <Check size={14} />}</span><span>{option.label}</span>
        </button>
      </li>)}
    </ul>}
  </div>
}

function DoctorsPage({ onBook }: { onBook: (specialty?: string) => void }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const list = useMemo(() => doctors.filter((doc) => (filter === 'all' || doc.dept.includes(filter)) && `${doc.name} ${doc.role} ${doc.dept.map((id: string) => `${department(id)?.short} ${department(id)?.title}`).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())), [filter, query])
  return <><PageHeading title="Our doctors and specialists" text="Our clinics are open seven days a week, and timings vary by doctor. Please call to confirm availability and book an appointment." tone="sky" icon="users" /><section className="route-section"><div className="route-width"><div className="route-doctor-filters"><label><Search size={19} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or specialty" aria-label="Search doctors by name or specialty" /></label><Dropdown ariaLabel="Filter by department" value={filter} onChange={setFilter} options={[{ value: 'all', label: 'All departments' }, ...departments.map((entry) => ({ value: entry.id, label: entry.short }))]} /></div><p className="route-result-count" role="status">{list.length ? `Showing ${list.length} of ${doctors.length} doctors and specialists` : 'No doctor matches that search. Try another name, or call reception for help.'}</p>{!list.length && <button type="button" className="imc-button" onClick={() => { setQuery(''); setFilter('all') }}>Show all doctors</button>}<DoctorList list={list} onBook={onBook} /></div></section><ContactBand onBook={onBook} /></>
}

function EmergencyPage({ onBook }: { onBook: (specialty?: string) => void }) {
  return <><PageHeading title="24-hour emergency care" text="Our emergency department is open day and night throughout the year. No appointment is required." tone="red" icon="siren"><button type="button" className="imc-button imc-button-light" onClick={() => onBook('the emergency department')}><Phone size={17} />Call now</button><a className="imc-text-light" href={D.map} target="_blank" rel="noreferrer"><MapPin size={17} />Get directions</a></PageHeading>
    <section className="route-section"><div className="route-width route-signs"><article><p className="route-kicker">Adults</p><h2>When to come to emergency</h2><ul>{D.signs.map((sign: string) => <li key={sign}>{sign}</li>)}</ul></article><article className="route-child-signs"><p className="route-kicker">Children</p><h2>Emergency signs in babies and children</h2><ul>{D.childSigns.map((sign: string) => <li key={sign}>{sign}</li>)}</ul></article></div></section>
    <section className="route-section route-tinted"><div className="route-width route-home-bottom"><div><p className="route-kicker">If you can</p><h2>What to bring.</h2><p>Bring the patient’s current medicines, recent test reports and CNIC if they are close at hand. Do not delay coming to the hospital to look for them.</p><div className="route-emergency-numbers">{D.phones.map((number: string) => <a key={number} href={tel(number)}>{number}</a>)}</div><img className="route-gate" src="/images/entrance-doors.jpg" alt="Emergency entrance doors at Islamabad Medical Center" loading="lazy" /></div><VisitPanel /></div></section><ContactBand onBook={onBook} specialty="the emergency department" /></>
}

function ContactBand({ onBook, specialty }: { onBook: (specialty?: string) => void; specialty?: string }) {
  return <section className="route-contact-band"><div className="route-width"><div><p className="route-kicker">Appointments</p><h2>Book your visit by phone.</h2><p>Tell reception what you need and they will help you choose a doctor and confirm a time.</p></div><div className="route-contact-phones">{D.phones.map((number: string) => <a key={number} href={tel(number)} onClick={(event) => { event.preventDefault(); onBook(specialty) }}>{number}<span className="route-contact-phone-icon"><ArrowUpRight size={17} /></span></a>)}</div></div></section>
}

function ContactPage({ onBook }: { onBook: (specialty?: string) => void }) {
  return <><PageHeading title="Contact us and book an appointment" text="Appointments are booked by telephone. Please call either number and our reception team will assist you." tone="blue" icon="phone" /><ContactBand onBook={onBook} /><section className="route-section"><div className="route-width route-contact-layout"><img src="/images/building.jpg" alt="Islamabad Medical Center in Adnan Plaza" /><VisitPanel /></div></section><section className="route-section route-tinted"><div className="route-width"><p className="route-kicker">Good to know</p><h2>Frequently asked questions.</h2><FaqList /></div></section></>
}

function Footer({ onBook }: { onBook: (specialty?: string) => void }) {
  return <footer className="imc-footer"><div className="route-width imc-footer-grid"><div><a className="imc-footer-brand" href="#home"><img src="/images/imc-logo.png" alt="" /><strong>Islamabad<br />Medical Center</strong></a><p className="imc-footer-tag">Patients are family.</p><p>{D.address}</p></div><nav aria-label="Departments"><h2>Departments</h2>{departments.map((entry) => <a href={`#${entry.id}`} key={entry.id}>{entry.short}</a>)}</nav><nav aria-label="Hospital"><h2>Hospital</h2>{[['home', 'Home'], ...navigation, ['emergency', 'Emergency']].map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav><div><h2>Appointments</h2>{D.phones.map((number: string) => <a className="imc-footer-tel" href={tel(number)} key={number}>{number}</a>)}<button type="button" onClick={() => onBook()}>Ask reception to help you book</button><p>Emergency open 24 hours</p></div></div><div className="imc-footer-wordmark" aria-hidden="true">ISLAMABAD MEDICAL CENTER</div><div className="route-width imc-legal"><p>The information on this website is for general guidance and does not replace professional medical advice. In an emergency, please come to the hospital immediately.</p><p>© 2026 Islamabad Medical Center. All rights reserved.</p></div></footer>
}

const EASTER_EGG_PHRASE = 'maryammadethis'

function EasterEgg() {
  const [visible, setVisible] = useState(false)
  const [confetti, setConfetti] = useState<{ left: number; color: string; delay: number; duration: number; rotate: number }[]>([])
  const buffer = useRef('')
  const hideTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const colors = ['#271a89', '#157a6e', '#346fa0', '#c93431', '#f4b740', '#eaf4f2']
    const onKey = (event: KeyboardEvent) => {
      if (event.key.length !== 1) return
      buffer.current = (buffer.current + event.key.toLowerCase()).slice(-EASTER_EGG_PHRASE.length)
      if (buffer.current === EASTER_EGG_PHRASE) {
        buffer.current = ''
        setConfetti(Array.from({ length: 36 }, () => ({
          left: Math.random() * 100,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 0.6,
          duration: 2.6 + Math.random() * 1.8,
          rotate: Math.random() * 360,
        })))
        setVisible(true)
        window.clearTimeout(hideTimer.current)
        hideTimer.current = window.setTimeout(() => setVisible(false), 4200)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); window.clearTimeout(hideTimer.current) }
  }, [])

  if (!visible) return null
  return <div className="easter-egg" role="status" onClick={() => setVisible(false)}>
    <div className="easter-egg-confetti" aria-hidden="true">{confetti.map((piece, index) => <span key={index} style={{ left: `${piece.left}%`, background: piece.color, animationDelay: `${piece.delay}s`, animationDuration: `${piece.duration}s`, transform: `rotate(${piece.rotate}deg)` }} />)}</div>
    <p className="easter-egg-text">Maryam Gurya</p>
  </div>
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [bookFor, setBookFor] = useState('')
  const [page, setPage] = useState(() => window.location.hash.slice(1) || 'home')
  const openBooking = (specialty = '') => { setBookFor(specialty); dialog.current?.showModal() }
  useEffect(() => {
    const update = () => setPage(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const selected = department(page)
    const titles: Record<string, string> = { home: 'Hospital and 24/7 Emergency Care', about: 'About Us', departments: 'Medical Departments', doctors: 'Our Doctors and Specialists', emergency: '24/7 Emergency Care in Islamabad', contact: 'Contact and Appointments' }
    document.title = page === 'home' ? 'Islamabad Medical Center' : `${selected?.title ?? titles[page] ?? 'Islamabad Medical Center'} | Islamabad Medical Center`
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    window.setTimeout(() => document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }), 0)
  }, [page])
  const selected = department(page)
  const content = selected ? <DepartmentPage entry={selected} onBook={openBooking} />
    : page === 'about' ? <AboutPage onBook={openBooking} />
      : page === 'departments' ? <DepartmentsPage onBook={openBooking} />
        : page === 'doctors' ? <DoctorsPage onBook={openBooking} />
          : page === 'emergency' ? <EmergencyPage onBook={openBooking} />
          : page === 'contact' ? <ContactPage onBook={openBooking} /> : <HomePage onBook={openBooking} />
  return <div className={page === 'home' ? 'page page-home' : 'page'}><div className="shell"><a className="skip-link" href="#main-content">Skip to content</a><Header page={page} openBooking={openBooking} /><main id="main-content" key={page}>{content}</main><Footer onBook={openBooking} /><div className="mobile-dock"><button type="button" onClick={() => openBooking()}><Phone size={18} />Call now</button><a href={D.map} target="_blank" rel="noreferrer"><MapPin size={18} />Directions</a></div><BookingDialog dialog={dialog} specialty={bookFor} /></div><EasterEgg /></div>
}
