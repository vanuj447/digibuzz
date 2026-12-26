import type { Metadata } from 'next';
import { Capabilities } from '@/components/universe/StoryChapters';
import { site } from '@/data/site';
import { servicesSchema } from '@/lib/seo';
import { serviceQuestions } from '@/data/service-questions';
import Link from 'next/link';
import './services.css';
export const metadata:Metadata={title:'Digital Marketing Services in Karnal, Chandigarh & Delhi NCR',description:'Explore website development, social media, advertising, content, branding and AI & CGI services from DigiBuzz in Karnal, Chandigarh, Delhi and Gurugram.',alternates:{canonical:'/digital-marketing'},openGraph:{title:'DigiBuzz Digital Marketing Services',description:site.description,url:`${site.url}/digital-marketing`,images:['/opengraph-image']}};
export default function ServicesPage() {
  return (
    <div className="services-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(servicesSchema).replace(/</g, '\\u003c'),
      }} />
      <Capabilities standalone />
      <section className="services-questions" id="questions" aria-labelledby="questions-title">
        <h2 id="questions-title">Common questions</h2>
        <div>
          {serviceQuestions.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <Link href="/#contact">Tell us about your project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
