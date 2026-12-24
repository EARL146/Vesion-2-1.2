import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { PROFILE } from '../data/site';
import '../styles/testerscan.css';

const screens = [
  {
    id: 'home', label: 'Home', path: '/',
    alt: 'TesterScan homepage with the website address field and a black and white warrior illustration',
    caption: 'Start with a domain you own or have permission to assess. The first snapshot is free.'
  },
  {
    id: 'workspace', label: 'Workspace', path: '/dashboard',
    alt: 'TesterScan workspace preview with assessment history and reports',
    caption: 'The workspace keeps new assessments, previous checks and reports together so you can revisit a site after making changes.'
  },
  {
    id: 'features', label: 'Features', path: '/#features',
    alt: 'TesterScan feature overview for a website security snapshot',
    caption: 'Review public HTTPS, security headers and DNS settings. Each finding includes evidence to help you decide what to fix first.'
  }
];

export default function TesterScanPage() {
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  const move = (step) => setIndex((i) => (i + step + screens.length) % screens.length);
  const preview = <img src={`/projects/testerscan-${screen.id}.webp`} alt={screen.alt} />;
  const dialog = React.useRef(null);
  const player = React.useRef(null);
  const video = React.useRef(null);
  const [failed, setFailed] = useState(false);
  const movie = '/projects/testerscan-bisaya.mp4';

  const playTour = () => {
    setFailed(false);
    player.current.showModal();
    video.current.src = movie;
    // Native controls stay available if autoplay is disabled.
    video.current.play().catch(() => {});
  };

  const releaseVideo = () => {
    video.current.pause();
    video.current.removeAttribute('src');
    video.current.load();
  };

  return (
    <section className="page-view page-tester" aria-label="TesterScan">
      <header className="tester__head">
        <div className="view__head">
          <span className="view__eyebrow">TesterScan</span>
          <h2 className="view__title">What does your website reveal?</h2>
          <p className="view__lede">A tour of the website security tool I built for site owners.</p>
        </div>
        <button type="button" className="tester__tour" onClick={playTour} aria-haspopup="dialog">
          <span><Play size={19} fill="currentColor" /></span>
          <span>Watch how it works<small>Bisaya · 0:34</small></span>
        </button>
      </header>
      <div className="sweep-glass tester">
        <div className="tester__intro">
          <div>
            <span className="view__eyebrow">Flagship project</span>
            <h3>TesterScan<span>.me</span></h3>
          </div>
          <p>I built TesterScan to explain what a website shares publicly. It checks HTTPS, security headers and DNS records, then turns those details into a report you can act on.</p>
          <a href={PROFILE.officialWebsite} target="_blank" rel="noopener noreferrer">
            Open TesterScan <ArrowUpRight size={17} />
          </a>
        </div>
        <figure>
          <div className="tester__window">
            <div className="tester__bar">
              <span className="ppanel__dots" aria-hidden="true"><i /><i /><i /></span>
              <span>testerscan.me<span>{screen.path}</span></span>
              <button type="button" onClick={() => dialog.current.showModal()} aria-label="Enlarge preview"><Expand size={16} /></button>
            </div>
            <button className="tester__image" type="button" onClick={() => dialog.current.showModal()} aria-label={`Enlarge ${screen.label} screenshot`}>
              {preview}
            </button>
          </div>
          <div className="tester__controls" role="group" aria-label="Product screens">
            <button type="button" onClick={() => move(-1)} aria-label="Previous screen"><ChevronLeft size={18} /></button>
            {screens.map(({ id, label }, i) => (
              <button type="button" key={id} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>
            ))}
            <button type="button" onClick={() => move(1)} aria-label="Next screen"><ChevronRight size={18} /></button>
          </div>
          <figcaption aria-live="polite">{screen.caption}</figcaption>
        </figure>

        <section className="tester__feedback" aria-labelledby="tester-comments">
          <h3 id="tester-comments">Community feedback</h3>
          <div className="community-comments">
            <figure>
              <blockquote>This is a useful tool, thank you for sharing the update. Read-only and passive is exactly the right approach for small website owners who want to know their security posture without fear of breaking anything. Copy-ready fixes are the part that matters most; a report people can act on beats a scary score every time. If you ever want feedback from fellow creators, or a place to list TesterScan when you are ready, there is a small group I help run where makers share and sell their apps, you would be very welcome there.</blockquote>
              <figcaption>RetiredTeacher Gene</figcaption>
            </figure>
            <div>
              <blockquote>Nice, a lot of AI-built sites need this.</blockquote>
              <p className="community-feature">
                <strong>TesterScan Max</strong>
                Check your website's frontend JavaScript for signs of exposed API keys and access tokens.
              </p>
            </div>
            <blockquote className="community-reaction">&#x1F64C;&#x1F525;</blockquote>
          </div>
        </section>
      </div>
      <dialog ref={dialog} className="tester__zoom" aria-label={screen.label} onClick={() => dialog.current.close()}>
        <button type="button" aria-label="Close preview"><X size={20} /></button>
        {preview}
      </dialog>
      <dialog ref={player} className="tester__player" aria-label="How to use TesterScan in Bisaya"
        onClose={releaseVideo} onClick={(e) => { if (e.target === e.currentTarget) player.current.close(); }}>
        <div>
          <strong>TesterScan · Bisaya</strong>
          <button type="button" onClick={() => player.current.close()} aria-label="Close video"><X size={20} /></button>
        </div>
        <video ref={video} controls playsInline preload="none" aria-label="TesterScan walkthrough, Bisaya with on-screen captions"
          onError={() => { if (video.current?.hasAttribute('src')) setFailed(true); }} />
        {failed && <a href={movie}>Open the video file</a>}
      </dialog>
    </section>
  );
}
