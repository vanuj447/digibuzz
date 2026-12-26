'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, Clapperboard, Instagram } from 'lucide-react';
import { behindTheScenes } from '@/data/site';
import ExpandingReel from './ExpandingReel';
import './behind-the-scenes.css';

type Film = (typeof behindTheScenes)[number];

function FilmCard({ film, mobile }: { film: Film; mobile: boolean }) {
  const origin = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const poster = <Image src={film.poster} alt={film.alt} width={360} height={640}
    sizes="(max-width: 760px) 43vw, 260px" unoptimized />;
  const linkLabel = 'Watch ' + film.title + ' behind the scenes on Instagram';
  const caption = <span className="shoot-caption">
    <Instagram size={15} /><span>{film.title}</span><ArrowUpRight size={15} />
  </span>;

  return (
    <div className="shoot-card" ref={origin} style={playing ? { opacity: 0 } : undefined}>
      {mobile ? (
        <a href={film.url} aria-label={linkLabel} target="_blank" rel="noreferrer">
          {poster}{caption}
        </a>
      ) : (
        <>
          <button type="button" aria-label={'Play ' + film.title + ' behind the scenes'}
            aria-haspopup="dialog" onClick={() => flushSync(() => setPlaying(true))}>
            {poster}
          </button>
          <a href={film.url} aria-label={linkLabel} target="_blank" rel="noreferrer">{caption}</a>
          {playing && <ExpandingReel film={film} origin={origin} onClose={() => setPlaying(false)} />}
        </>
      )}
    </div>
  );
}

export default function BehindTheScenes({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className="shoots" data-emerge data-reveal>
      <h3><Clapperboard size={19} />Behind the scenes</h3>
      <div className="shoot-pair">
        {behindTheScenes.map(film => <FilmCard key={film.url} film={film} mobile={mobile} />)}
      </div>
    </div>
  );
}
