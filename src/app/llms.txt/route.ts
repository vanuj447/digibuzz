import { site } from '@/data/site';
import { services } from '@/data/services';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# ' + site.name, '', '> ' + site.description, '',
    '## About DigiBuzz', '',
    '- [Agency and portfolio](' + site.url + '/)',
    '- [Services and common questions](' + site.url + '/digital-marketing)',
    '- [Project enquiries](' + site.url + '/#contact)',
    '- [Instagram](' + site.socials.instagram + ')', '',
    '## Services', '',
    ...services.map(service => '- **' + service.name + '** — ' + service.description), '',
    '## Contact', '',
    '- Service areas include Karnal, Chandigarh, Delhi and Gurugram (Gurgaon), India.',
    '- Email ' + site.email,
    '- Phone ' + site.phone, '',
  ];
  return new Response(lines.join('\n'), { headers: {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Robots-Tag': 'noindex',
  } });
}
