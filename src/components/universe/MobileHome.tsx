'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Camera, Check, Code2,
  Instagram, MapPin, Menu, MessageCircle, Orbit, PenTool, Phone, Plus, Radio, Sparkles,
  Target, UsersRound, X,
} from 'lucide-react';
import { Brand } from '../Shell';
import EnquiryForm from './EnquiryForm';
import BehindTheScenes from './BehindTheScenes';
import { services } from '@/data/services';
import { clientProfiles, process as workflow, reels, site } from '@/data/site';
import { useSwipe } from '@/lib/useSwipe';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/inter';
import './mobile-home.css';

const links = [
  ['About us', 'about'], ['Services', 'expertise'], ['How we work', 'process'],
  ['Our portfolio', 'work'], ['Our clients', 'clients'], ['Contact', 'contact'],
];
const serviceIcons = [Target, Radio, UsersRound, Camera, Orbit, PenTool, Code2];
const phoneClients = [...clientProfiles].sort((a, b) => a.phoneOrder - b.phoneOrder);
const motionPreference = '(prefers-reduced-motion: reduce)';
const number = (i: number) => String(i + 1).padStart(2, '0');

function MobileHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="mobile-header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="mobile-nav-bar">
        <a href="#arrival" aria-label="DigiBuzz home" onClick={() => setOpen(false)}><Brand /></a>
        <button ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="mobile-menu" hidden={!open} aria-label="Main navigation">
        {links.map(([label, id]) => (
          <Link key={id} href={id === 'expertise' ? '/digital-marketing' : '#' + id} prefetch={false}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              setOpen(false);
              // Keep the service page discoverable while normal taps stay on this page.
              if (id === 'expertise') {
                event.preventDefault();
                window.location.hash = id;
              }
            }}>
            {label}<ArrowUpRight size={17} />
          </Link>
        ))}
      </nav>
    </header>
  );
}

// Preserve the three featured covers in the opening spread, then cycle through the full portfolio.
const showcaseReels = [1, 5, ...reels.map((_, i) => i).filter(i => ![1, 5, 6].includes(i)), 6]
  .map(i => reels[i]);

function MobilePortfolio() {
  const [active, setActive] = useState(0);
  const count = showcaseReels.length;
  function shift(direction: number) {
    setActive(previous => (previous + direction + count) % count);
  }
  const swipe = useSwipe(shift);
  return (
    <section id="work">
      <h2>Our <em>portfolio</em></h2>
      <div className="mobile-showcase">
        <div className="mobile-triptych" data-reveal role="group" aria-label="Client reels" {...swipe}>
          {[-2, -1, 0, 1, 2].map(offset => {
            const index = (active + offset + count) % count;
            const reel = showcaseReels[index];
            const outside = Math.abs(offset) === 2;
            return <a key={reel.url} href={reel.url} target="_blank" rel="noreferrer" data-slot={offset}
              aria-current={offset === 0 ? 'true' : undefined}
              aria-hidden={outside} tabIndex={outside ? -1 : 0}
              aria-label={'Watch client reel ' + number(index) + ' on Instagram'}>
              {reel.thumbnail && <Image src={reel.thumbnail} alt="" width={360} height={640}
                draggable={false} sizes="(max-width: 500px) 35vw, 185px" />}
            </a>;
          })}
        </div>
        <div className="mobile-reel-controls">
          <button onClick={() => shift(-1)} aria-label="Previous reel"><ArrowLeft size={20} /></button>
          <span aria-live="polite" aria-atomic="true"><b>{number(active)}</b> / {count}</span>
          <button onClick={() => shift(1)} aria-label="Next reel"><ArrowRight size={20} /></button>
        </div>
        <a className="mobile-inline-link" href={showcaseReels[active].url} target="_blank" rel="noreferrer">
          <Instagram size={16} /> Watch on Instagram <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

function MobileServices() {
  return (
    <section id="expertise">
      <h2>Our <em>services</em></h2>
      <p>Choose a service to see what’s included.</p>
      <div className="mobile-offers">
        {services.map((service, i) => {
          const Icon = serviceIcons[i];
          return (
            <details key={service.slug} data-reveal name="mobile-services" id={'service-' + service.slug}>
              <summary><Icon size={19} />{service.name}<Plus size={18} /></summary>
              <div>
                <p>{service.description}</p>
                <ul>{service.capabilities.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul>
                <a href="#contact">Discuss your project <ArrowRight size={15} /></a>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

const stepCopy = [
  'We get to know your customers, your offer and what you want to achieve.',
  'We pick the channels, plan your budget and map out the first month of content.',
  'We write scripts, shoot on location and edit each reel and ad for its platform.',
  'We publish your content and run ads to reach people interested in your offer.',
  'We review enquiries and sales with you, then adjust the ads and creative.',
];

function MobileProcess() {
  const [current, setCurrent] = useState(0);
  const [manual, setManual] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = panel.current;
    if (!element || manual || !window.IntersectionObserver) return;
    const preference = matchMedia(motionPreference);
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    function sync() {
      clearInterval(timer);
      if (visible && !document.hidden && !preference.matches) {
        timer = setInterval(() => setCurrent(i => (i + 1) % workflow.length), 4400);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.45 });
    observer.observe(element);
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [manual]);

  return (
    <section id="process">
      <h2>How we <em>work</em></h2>
      <p>Follow a campaign from the first call to the next round of ads.</p>
      <div className="mobile-process" ref={panel} data-reveal>
        <div className="mobile-steps" role="group" aria-label="Campaign steps">
          {workflow.map(([title], i) => (
            <button key={title} aria-pressed={current === i} aria-controls="step-detail"
              onClick={() => { setManual(true); setCurrent(i); }}>
              <span>{number(i)}</span><span>{title}</span>
            </button>
          ))}
        </div>
        <div id="step-detail"><p key={current}>{stepCopy[current]}</p></div>
      </div>
      <BehindTheScenes mobile />
    </section>
  );
}

export default function MobileHome() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Use the browser's scroll timeline where available. Older phones reveal once on entry.
    if (!window.IntersectionObserver || matchMedia(motionPreference).matches ||
        CSS.supports('(animation-timeline: view()) and (animation-range: entry 0% cover 20%)')) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('mobile-in');
        observer.unobserve(entry.target);
      }
    });
    root.current?.querySelectorAll('[data-reveal], section > h2, .shoot-card, .enquiry-form')
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mobile-site" ref={root}>
      <div className="mobile-sky" aria-hidden="true">
        <span className="shooting-star" />
        <span className="shooting-star" />
        <span className="shooting-star" />
      </div>
      <MobileHeader />
      <section id="arrival" className="mobile-hero">
        <div className="mobile-tag"><Sparkles size={15} /> Creative agency</div>
        <h1>Make your brand<br /><em>impossible to ignore.</em></h1>
        <p>We turn what makes your brand different into content people watch, share and remember.</p>
        <a className="mobile-primary" href="#expertise">Explore our services <ArrowRight size={16} /></a>
        <div className="mobile-wave" aria-hidden="true" />
      </section>

      <section id="about">
        <h2>Meet <em>DigiBuzz</em></h2>
        <p>We’re a digital marketing agency bringing filmmakers, designers and ad specialists together. The same team that plans your campaign helps decide what to shoot and where to share it.</p>
        <div className="mobile-area"><MapPin size={16} /> Karnal · Chandigarh · Delhi NCR</div>
      </section>

      <MobileServices />
      <MobileProcess />
      <MobilePortfolio />

      <section id="clients">
        <h2>Our <em>clients</em></h2>
        <p>Explore the brands we work with on Instagram.</p>
        <div className="mobile-client-list">
          {phoneClients.map(client => (
            <a key={client.handle} data-reveal href={client.url} target="_blank" rel="noreferrer">
              <Instagram size={20} /><span>{client.name}<small>@{client.handle}</small></span><ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>What do you want<br /> <em>to grow?</em></h2>
        <p>Tell us about your business and the kind of campaign you have in mind.</p>
        <EnquiryForm />
        <div className="mobile-contact-links" data-reveal>
          <a href={'https://wa.me/' + site.whatsapp.replace(/\D/g, '')} className="mobile-primary" target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a href={'tel:' + site.phone}><Phone size={15} /> +91 97290 00829</a>
          <a href={'mailto:' + site.email}>{site.email}</a>
        </div>
      </section>
      <footer className="mobile-footer">
        <div><a href="#arrival" aria-label="Back to top"><Brand /></a>
          <a href={site.socials.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> @digibuzzmarketing.in</a>
        </div>
        <p>Digital marketing for brands in Karnal, Chandigarh, Delhi and Gurugram (Gurgaon).</p>
        <div><span>© {new Date().getFullYear()} DigiBuzz</span><Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link><a href="#arrival" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
      </footer>
    </div>
  );
}
