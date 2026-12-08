'use client';
import dynamic from 'next/dynamic';
import { useSyncExternalStore } from 'react';
import MobileHome from './universe/MobileHome';
const DesktopHome=dynamic(()=>import('./UniverseHome'),{ssr:false});
const subscribe=(notify:()=>void)=>{const media=matchMedia('(max-width:760px)');media.addEventListener('change',notify);return()=>media.removeEventListener('change',notify);};
const snapshot=()=>matchMedia('(max-width:760px)').matches;
export default function ResponsiveHome(){const mobile=useSyncExternalStore(subscribe,snapshot,()=>true);return mobile?<MobileHome/>:<DesktopHome/>;}
