import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { services } from '@/data/services';
const pages:Record<string,{title:string;description:string}>={about:{title:'Our studio',description:'Creative minds and purposeful execution. Meet the thinking behind DigiBuzz.'},'our-work':{title:'Selected work',description:'Campaigns, websites, brand identities, and content from DigiBuzz Marketing.'},results:{title:'Results',description:'Evidence-led campaign stories and verified client outcomes.'},reels:{title:'Reels',description:'Short-form storytelling with a business purpose.'},blog:{title:'Inside the buzz',description:'Creative journal and editorial outlines from DigiBuzz.'},contact:{title:'Let’s create something big',description:'Start a conversation about your brand’s next chapter.'},privacy:{title:'Privacy Policy',description:'How DigiBuzz Marketing uses your enquiry details, where they are stored and how to contact us about your data.'},terms:{title:'Terms of Use',description:'Terms for browsing the DigiBuzz Marketing website, sharing portfolio links and requesting our creative services.'}};
export function generateStaticParams(){return [...Object.keys(pages),...services.map(s=>s.slug)].map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=services.find(s=>s.slug===slug);const p=pages[slug];return {robots:slug==='privacy'||slug==='terms'?{index:false,follow:true}:undefined,openGraph:p?{title:p.title+' | DigiBuzz Marketing',description:p.description,url:'/'+slug,images:['/opengraph-image']}:undefined,title:s?.name||p?.title,description:s?.description||p?.description,alternates:{canonical:`/${slug}`}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(s=>s.slug===slug);if(s||slug==='website-development')redirect('/#expertise');
if (!Object.hasOwn(pages, slug)) notFound();
if (slug === 'privacy' || slug === 'terms') {
  return <LegalPage kind={slug} />;
}
const destinations:Record<string,string>={about:'about','our-work':'work',results:'work',reels:'work',blog:'about',contact:'contact'};
redirect('/#'+destinations[slug]);
}