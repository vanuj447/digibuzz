import Link from 'next/link';
import { ArrowUp, ArrowUpRight, ChevronDown, FilePenLine, LockKeyhole, Mail } from 'lucide-react';
import { site } from '@/data/site';
import './legal.css';

const privacy = [
  {
    id: 'collection', title: 'What we collect',
    paragraphs: [
      'When you send an enquiry, we ask for your name, business name, phone number, business email and location. You can also share a website, Instagram handle and project notes.',
      'We ask about your industry, products, audience, current marketing, goals, services, budget range and timeline. The form records your consent, a submission ID and the time we receive your enquiry.',
      'Please leave out passwords, payment details, identity documents and private information about your customers or children.',
    ],
  },
  {
    id: 'purpose', title: 'How we use your details',
    paragraphs: [
      'We use your brief to understand the work, assess whether we can help and follow up by email, phone or WhatsApp. We may prepare a proposal or arrange a meeting. The submission ID helps us avoid duplicate entries if you retry.',
      'Your answers stay in the form as you move through the steps. The website sends them to us when you submit the final step. Enquiring does not sign you up for a newsletter.',
    ],
  },
  {
    id: 'providers', title: 'Who handles your information',
    paragraphs: [
      'DigiBuzz Marketing handles your enquiry. Netlify hosts the website and processes form requests. We use Google Apps Script to record enquiries in Google Sheets and Gmail for email correspondence.',
      'These providers may process data outside India. We share details where needed to respond to you, operate and protect the website or meet a legal obligation. We do not sell enquiry details.',
    ],
  },
  {
    id: 'browsing', title: 'Cookies and external links',
    paragraphs: [
      'Our hosting provider may process technical information such as your IP address, browser, requested page and request time to deliver the site and investigate errors or abuse. This website does not set advertising or analytics cookies.',
      'Portfolio links open Instagram. Behind-the-scenes films play on this site on desktop and open Instagram on phones. The WhatsApp button opens a separate chat and does not send your form answers. Those services apply their own privacy policies when you use them.',
    ],
  },
  {
    id: 'retention', title: 'Storage and retention',
    paragraphs: [
      'We keep enquiry records while we respond, prepare a proposal and follow up. When that purpose ends, we delete or anonymise details we no longer need. If you become a client, we may keep relevant project records for the engagement, accounting, legal obligations or resolving disputes.',
      'Form submissions travel over HTTPS. No online service is completely secure. If you think your details have been exposed or sent to us by mistake, please contact us promptly.',
    ],
  },
  {
    id: 'choices', title: 'Your choices and requests',
    paragraphs: [
      'You can ask what information we hold about you, request a correction or deletion, withdraw consent to further contact or raise a privacy concern. Use the email below and tell us what you would like us to do. Contacting us from the address you used for your enquiry helps us find the right record.',
      'We may ask for confirmation of your identity before acting. If we need to keep a record for legal reasons, we will explain why. You can also contact the relevant authority where applicable law allows.',
    ],
  },
];

const terms = [
  {
    id: 'scope', title: 'Using this website',
    paragraphs: [
      'DigiBuzz Marketing operates this website to introduce our creative and marketing services, share client work and receive business enquiries. These terms apply when you use the site. If you disagree with them, please stop using it.',
      'If you contact us on behalf of a business, make sure you have permission to represent it and share the details you provide.',
    ],
  },
  {
    id: 'projects', title: 'Enquiries and project agreements',
    paragraphs: [
      'Sending an enquiry, selecting a budget or discussing a start date does not book a shoot, reserve our team or create a paid engagement. A submission confirmation only acknowledges receipt.',
      'Before work begins, we agree on scope, fees, advertising spend, timing, revisions, cancellation terms and usage rights in writing. The agreement for your project governs those services if it differs from this website.',
    ],
  },
  {
    id: 'ownership', title: 'Portfolio and usage rights',
    paragraphs: [
      'DigiBuzz, our clients and other rights holders retain their rights in the names, logos, designs, photographs, videos, music and writing shown here. A public portfolio entry does not grant a licence to reuse the work.',
      'You may share links to public pages and posts. For permission to edit, republish or use an asset in a campaign, contact the relevant rights holder first. If you believe something on this site infringes your rights, email us the page link and details of your claim.',
    ],
  },
  {
    id: 'conduct', title: 'Responsible use',
    paragraphs: [
      'Use the website lawfully. Do not submit spam, impersonate someone, try to access private information, interfere with the site or send harmful material.',
      'Share only information we need to understand your brief. Our Privacy Policy explains how we handle details you submit and how to contact us about them.',
    ],
  },
  {
    id: 'results', title: 'Results and third-party services',
    paragraphs: [
      'Our portfolio illustrates past work. Campaign performance depends on factors including audience, budget, timing, competition and platform changes. We do not guarantee rankings, reach, leads, sales or a particular return on advertising spend.',
      'Links to Instagram, WhatsApp and other third-party services are provided for convenience. Their content, availability and terms are controlled by those services.',
    ],
  },
  {
    id: 'availability', title: 'Availability and liability',
    paragraphs: [
      'We aim to keep the website accurate and available, but content can change and access may be interrupted. Confirm project details directly with us before relying on website information to make a business decision.',
      'To the extent permitted by law, DigiBuzz is not responsible for indirect losses arising from use of this website. These terms do not exclude liability or limit rights that cannot be excluded or limited by law.',
    ],
  },
  {
    id: 'law', title: 'Governing law and changes',
    paragraphs: [
      'Indian law governs these website terms, subject to any mandatory rights you have under applicable law. If you have a concern, contact us using the details below so we can try to resolve it. You retain the right to approach a competent court or authority.',
      'We may update these terms when the website or our services change. The date at the top of this page identifies the latest version.',
    ],
  },
];

function Orbit({ privacy }: { privacy: boolean }) {
  const Icon = privacy ? LockKeyhole : FilePenLine;
  return (
    <div className="policy-orbit" aria-hidden="true">
      <div className="policy-seal"><Icon strokeWidth={1.45} /></div>
      {[0, 1, 2, 3, 4].map(index => <i key={index} />)}
    </div>
  );
}

export default function LegalPage({ kind }: { kind: 'terms' | 'privacy' }) {
  const isPrivacy = kind === 'privacy';
  const sections = isPrivacy ? privacy : terms;
  const other = isPrivacy ? '/terms' : '/privacy';
  const caption = isPrivacy ? 'Terms of Use' : 'Privacy Policy';
  const number = (index: number) => String(index + 1).padStart(2, '0');
  const contents = (
    <nav aria-label="On this page">
      {sections.map(({ id, title }, i) => (
        <a key={id} href={'#' + id}><span>{number(i)}</span>{title}</a>
      ))}
      <a href="#questions"><span><Mail size={15} /></span>Contact us</a>
    </nav>
  );
  return (
    <article className="policy" id="top">
      <header className="policy-hero">
        <div className="policy-width">
          <div>
            <p className="policy-date">Last updated <time dateTime="2026-12-27">27 December 2026</time></p>
            <h1>{isPrivacy ? <>Privacy <em>Policy</em></> : <>Terms <em>of Use</em></>}</h1>
            <p>{isPrivacy
              ? 'What happens to your information when you browse our work or send DigiBuzz a project brief.'
              : 'What you can share from our portfolio and what happens when you enquire about a project.'}</p>
          </div>
          <Orbit privacy={isPrivacy} />
        </div>
      </header>
      <div className="policy-width policy-layout">
        <aside>
          <div className="policy-index"><h2>On this page</h2>{contents}</div>
          <details><summary>On this page <ChevronDown size={18} /></summary>{contents}</details>
        </aside>
        <div className="policy-text">
          {sections.map(({ id, title, paragraphs }, i) => (
            <section key={id} id={id} tabIndex={-1}>
              <h2><span aria-hidden="true">{number(i)}</span>{title}</h2>
              {paragraphs.map(p => <p key={p}>{p}</p>)}
              {id === 'conduct' && <Link href="/privacy">Read the Privacy Policy <ArrowUpRight size={16} /></Link>}
            </section>
          ))}
          <section id="questions" tabIndex={-1}>
            <h2>{isPrivacy ? 'Contact us about your data' : 'Questions about these terms?'}</h2>
            <p>{isPrivacy ? 'Send your request or complaint to the DigiBuzz Marketing team.' : 'Get in touch with DigiBuzz Marketing about permissions, website content or a project enquiry.'}</p>
            <a href={'mailto:' + site.email + '?subject=' + (isPrivacy ? 'Privacy%20request' : 'Website%20terms')}><Mail size={17} />{site.email}</a>
            <a href={'tel:' + site.phone}>+91 97290 00829</a>
          </section>
          <div className="policy-links">
            <Link href={other}>{caption}<ArrowUpRight size={16} /></Link>
            <a href="#top">Back to top<ArrowUp size={16} /></a>
          </div>
        </div>
      </div>
    </article>
  );
}
