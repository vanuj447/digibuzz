export const site = {
  name: 'DigiBuzz Marketing', url: 'https://digibuzzmarketing.in',
  description: 'DigiBuzz Marketing offers social media management, Meta and Google Ads, content production, branding and AI & CGI campaigns for brands in Karnal, Chandigarh and Delhi NCR.',
  // Populate only with approved business details. Empty values never become dead links.
  logo: '', email: 'Digibuzz.marketing.info@gmail.com', phone: '+919729000829', whatsapp: '+919729000829', address: 'NCR | Karnal | Chandigarh', bookingUrl: '',
  socials: { instagram: 'https://www.instagram.com/digibuzzmarketing.in/', linkedin: '', youtube: '' },
};
export const process = [
 ['Discover','Understanding your business, audience and objectives.'],
 ['Strategise','Building a customised marketing roadmap.'],
 ['Create','Producing content, campaigns and creative assets.'],
 ['Amplify','Reaching the right audience through digital platforms.'],
 ['Optimise','Analysing performance and improving results.'],
];
export type Reel = { title:string; url:string; thumbnail?:string };
export const reels: Reel[] = [
  { title: 'Client reel 01', url: 'https://www.instagram.com/reel/DeJkKKANcz9/', thumbnail: '/images/reels/DeJkKKANcz9.jpg' },
  { title: 'Client reel 02', url: 'https://www.instagram.com/reel/DegWtb9gxfq/', thumbnail: '/images/reels/DegWtb9gxfq.jpg' },
  { title: 'Client reel 03', url: 'https://www.instagram.com/reel/DIN0e1Yxvjt/', thumbnail: '/images/reels/DIN0e1Yxvjt.jpg' },
  { title: 'Client reel 04', url: 'https://www.instagram.com/reel/C5sv73Ux4LQ/', thumbnail: '/images/reels/C5sv73Ux4LQ.jpg' },
  { title: 'Client reel 05', url: 'https://www.instagram.com/reel/DdvrYhsI94o/', thumbnail: '/images/reels/DdvrYhsI94o.jpg' },
  { title: 'Client reel 06', url: 'https://www.instagram.com/reel/DdHAP2Rhdcq/', thumbnail: '/images/reels/DdHAP2Rhdcq.jpg' },
  { title: 'Client reel 07', url: 'https://www.instagram.com/reel/DZrIEkWxG6A/', thumbnail: '/images/reels/DZrIEkWxG6A.jpg' },
  { title: 'Client reel 08', url: 'https://www.instagram.com/reel/DYoj5ruRJZP/', thumbnail: '/images/reels/DYoj5ruRJZP.jpg' },
  { title: 'Client reel 09', url: 'https://www.instagram.com/reel/DbSys5TpdIp/', thumbnail: '/images/reels/DbSys5TpdIp.jpg' },
  { title: 'Client reel 10', url: 'https://www.instagram.com/reel/Dca4g7SMbdU/', thumbnail: '/images/reels/Dca4g7SMbdU.jpg' },
  { title: 'Client reel 11', url: 'https://www.instagram.com/reel/Dg6-01wxBpq/', thumbnail: '/images/reels/Dg6-01wxBpq.jpg' },
  { title: 'Client reel 12', url: 'https://www.instagram.com/reel/DhUtuC7Bc9w/', thumbnail: '/images/reels/DhUtuC7Bc9w.jpg' },
  { title: 'Client reel 13', url: 'https://www.instagram.com/reel/DhUf9BOzuR6/', thumbnail: '/images/reels/DhUf9BOzuR6.jpg' },
  { title: 'Client reel 14', url: 'https://www.instagram.com/reel/DhIzoDsBOWe/', thumbnail: '/images/reels/DhIzoDsBOWe.jpg' },
  { title: 'Client reel 15', url: 'https://www.instagram.com/reel/Dg61T1qT0c4/', thumbnail: '/images/reels/Dg61T1qT0c4.jpg' },
  { title: 'Gala Deventure wedding venue', url: 'https://www.instagram.com/reel/DfuJ6BHA5i4/', thumbnail: '/images/reels/DfuJ6BHA5i4.jpg' },
  { title: 'Gala Deventure guest welcome', url: 'https://www.instagram.com/reel/DfR1oBSgpsf/', thumbnail: '/images/reels/DfR1oBSgpsf.jpg' },
];

export const behindTheScenes = [
  {
    title: 'On location',
    alt: 'DigiBuzz crew filming at an event venue',
    url: 'https://www.instagram.com/reel/DebA_yyAonB/',
    poster: '/images/reels/DebA_yyAonB.jpg',
    video: '/videos/behind-the-scenes.mp4',
  },
  {
    title: '3R Fitness',
    alt: 'DigiBuzz filming a campaign on the gym floor at 3R Fitness',
    url: 'https://www.instagram.com/reel/DY4xEB7TMBJ/',
    poster: '/images/reels/DY4xEB7TMBJ.jpg',
    video: '/videos/behind-the-scenes-3r-fitness.mp4',
  },
];

export const clientProfiles = [
  { name: 'Gala Deventure', handle: 'galadeventurekarnal', phoneOrder: 4 },
  { name: 'The Ruttba', handle: 'theruttba', phoneOrder: 5 },
  { name: 'Ainakvala', handle: 'ainakvala.official', phoneOrder: 7 },
  { name: 'Arora Folding Furniture', handle: 'arora_foldingfurniture', phoneOrder: 8 },
  { name: '3R Fitness', handle: '3rfitnesskarnal', phoneOrder: 6 },
  { name: 'Lino Perros', handle: 'linoperros', phoneOrder: 1 },
  { name: 'D’Decor', handle: 'ddecor367', phoneOrder: 9 },
  { name: 'Pistevo Lifestyle', handle: 'pistevo_lifestyle', phoneOrder: 2 },
  { name: 'Mount Sinai School, Karnal', handle: 'mount.sinai.school.karnal', phoneOrder: 3 },
].map(client => ({ ...client, url: 'https://www.instagram.com/' + client.handle + '/' }));
