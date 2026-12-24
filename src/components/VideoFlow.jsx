import React, { useEffect, useRef, useState } from 'react';
import {
  Braces, ChevronLeft, ChevronRight, Clock, Globe, HardDrive, ListFilter,
  Maximize2, Merge, Minimize2, MousePointerClick, Paperclip, Pause, Play,
  RotateCcw, Split, SquarePen, Zap
} from 'lucide-react';
import { siGooglegemini, siGooglesheets, siYoutube } from 'simple-icons';
import { BrandIcon } from './Icons';
import '../styles/video-flow.css';

const width = 1440;
const height = 850;
const size = 76;
const publishing = [
  { x: 76, y: 460, icon: Clock, title: 'Schedule Trigger', detail: 'Start the publishing run on a schedule.' },
  { x: 226, y: 460, brand: siGooglesheets, title: 'Get row(s) in sheet', sub: 'read: sheet', detail: 'Read the video queue from Google Sheets.' },
  { x: 364, y: 460, icon: ListFilter, color: '#129761', title: 'Limit', detail: 'Limit the rows processed in this run.' },
  { x: 504, y: 460, icon: Paperclip, title: 'Google Flow – MCP Connection', detail: 'Pass the selected work to Google Flow through the MCP connection.' },
  { x: 656, y: 460, icon: HardDrive, color: '#149244', title: 'Read/Write Files from Disk', detail: 'Read the video file and send it to the YouTube and Facebook branches.' },
  { x: 818, y: 324, brand: siYoutube, title: 'Upload a video', sub: 'upload: video', detail: 'Upload the video to YouTube. The result goes to the final merge.' },
  { x: 818, y: 498, icon: Globe, color: '#6551d9', title: 'FB Start', sub: 'POST', detail: 'Start a Facebook video upload session.' },
  { x: 818, y: 686, icon: Braces, color: '#d86c12', title: 'Fb Prep', detail: 'Prepare the video data for the Facebook branch.' },
  { x: 948, y: 686, icon: Merge, color: '#158794', title: 'Fb Merge', sub: 'combine', detail: 'Combine the session details with the prepared video.' },
  { x: 1078, y: 686, icon: Globe, color: '#6551d9', title: 'FB Upload', sub: 'POST', detail: 'Transfer the video to Facebook.' },
  { x: 1208, y: 686, icon: Globe, color: '#6551d9', title: 'Fb Publish', sub: 'POST', detail: 'Send the publish request for the uploaded Facebook video.' },
  { x: 1236, y: 420, icon: Merge, color: '#158794', title: 'Merge', sub: 'append', detail: 'Bring the YouTube and Facebook results together.' },
  { x: 1360, y: 420, brand: siGooglesheets, title: 'Update row in sheet', sub: 'update: sheet', detail: 'Write the publishing results back to the Google Sheets queue.' }
];

const setup = [
  { x: 88, icon: MousePointerClick, title: 'Manual trigger', detail: 'Start the prompt setup manually.' },
  { x: 280, brand: siGooglegemini, title: 'Message a model', detail: 'Ask a model for text to use in the next steps.' },
  { x: 484, icon: Braces, title: 'Code in JavaScript', detail: 'Process the model response in JavaScript.' },
  { x: 654, icon: Split, title: 'Split Out', detail: 'Separate the first list into individual items.' },
  { x: 824, icon: Split, title: 'Split Out1', detail: 'Split the next list into individual items.' },
  { x: 1000, icon: Braces, title: 'Prepare Flow Prompts', detail: 'Prepare the text prompts for Google Flow.' },
  { x: 1182, icon: SquarePen, title: 'Edit Fields', detail: 'Map the prepared values to sheet columns.' },
  { x: 1352, brand: siGooglesheets, title: 'Google Sheets', detail: 'Append the prepared rows to Google Sheets.' }
].map(node => ({ ...node, y: 125, disabled: true }));

const nodes = [...publishing, ...setup];
const edges = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7],
  [6, 8, -14], [7, 8, 14], [8, 9], [9, 10], [5, 11, 14], [10, 11, -14], [11, 12],
  ...setup.slice(1).map((_, i) => [publishing.length + i, publishing.length + i + 1])
];

function Connections() {
  return (
    <svg className="flow-lines" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <marker id="flow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#93989e" />
        </marker>
      </defs>
      {edges.map(([a, b, offset = 0]) => {
        const start = nodes[a];
        const end = nodes[b];
        const x = start.x + size / 2;
        const y = start.y;
        const tx = end.x - size / 2;
        const ty = end.y + offset;
        const bend = Math.max((tx - x) * 0.52, 30);
        const path = a === 10
          ? `M${x} ${y} C1340 ${y} 1288 566 1198 566 S1124 ${ty} ${tx - 6} ${ty}`
          : `M${x} ${y} C${x + bend} ${y} ${tx - bend} ${ty} ${tx - 6} ${ty}`;
        return (
          <g key={`${a}-${b}`} fill="white" stroke="#93989e" strokeWidth="1.8">
            <path d={path} fill="none" markerEnd="url(#flow-arrow)" />
            <circle cx={x} cy={y} r="5" /><circle cx={tx} cy={ty} r="5" />
          </g>
        );
      })}
    </svg>
  );
}

export default function VideoFlow() {
  const viewport = useRef(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [started, setStarted] = useState(false);
  const current = nodes[step];
  const last = step === publishing.length - 1;

  function select(index) {
    setPlaying(false);
    setStarted(true);
    setStep(index);
    if (viewport.current.clientWidth < 660) setZoom(true);
  }

  useEffect(() => {
    if (!playing) return;
    if (last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep(step + 1), 2400);
    return () => clearTimeout(timer);
  }, [playing, step, last]);

  useEffect(() => {
    const el = viewport.current;
    const center = () => el.scrollTo({
      left: el.scrollWidth * current.x / width - el.clientWidth / 2,
      top: el.scrollHeight * (current.y + 35) / height - el.clientHeight / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
    center();
    window.addEventListener('resize', center);
    return () => window.removeEventListener('resize', center);
  }, [current, zoom]);

  return (
    <section className="video-flow" aria-label="n8n video automation">
      <div className="video-flow__intro">
        <div>
          <span className="sgrid__eyebrow">n8n video automation</span>
          <h3>From Google Sheets to YouTube and Facebook.</h3>
          <p>My scheduled workflow picks up a video from the queue, sends it to both platforms and updates the sheet.</p>
        </div>
        <button type="button" className="video-flow__play" onClick={() => {
          if (current.disabled || last) setStep(0);
          if (viewport.current.clientWidth < 660) setZoom(true);
          setStarted(true);
          setPlaying(!playing);
        }}>
          {playing ? <Pause size={15} /> : last ? <RotateCcw size={15} /> : <Play size={15} />}
          {playing ? 'Pause tour' : last ? 'Replay tour' : step && !current.disabled ? 'Continue tour' : 'Play tour'}
        </button>
      </div>
      <div className="video-flow__canvas">
        <span className="video-flow__colors" aria-hidden="true" />
        <div className="video-flow__scroll" ref={viewport}>
          <div className={`video-flow__map ${zoom ? 'is-zoomed' : ''}`} style={{aspectRatio: `${width} / ${height}`}}>
            <Connections />
            {nodes.map(({ x, y, title, icon: Icon, brand, disabled, color, sub }, i) => (
              <button type="button" key={title} aria-pressed={started && i === step}
                className={disabled ? 'flow-step is-inactive' : 'flow-step'}
                aria-label={disabled ? `${title} (deactivated)` : title}
                onClick={() => select(i)}
                style={{ left: `${(x - size / 2) / width * 100}%`, top: `${(y - size / 2) / height * 100}%`, width: `${size / width * 100}%`, color }}>
                {i === 0 || i === publishing.length ? <Zap className="flow-step__trigger" fill="currentColor" /> : null}
                {brand ? <BrandIcon item={brand} /> : <Icon strokeWidth={1.8} />}
                <span>{title}{(sub || disabled) && <small>{disabled ? '(Deactivated)' : sub}</small>}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="video-flow__detail">
        <div role="status">
          <small>{current.disabled ? 'Prompt setup · Deactivated' : `Publishing · ${step + 1} of ${publishing.length}`}</small>
          <strong>{current.title}</strong>
          <p>{current.detail}</p>
        </div>
        <div className="video-flow__nav">
          <button type="button" className="video-flow__zoom" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            {zoom ? <Minimize2 size={16} /> : <Maximize2 size={16} />} {zoom ? 'Fit view' : 'Zoom in'}
          </button>
          <button type="button" aria-label="Previous step" onClick={() => select((step + nodes.length - 1) % nodes.length)}><ChevronLeft size={19} /></button>
          <button type="button" aria-label="Next step" onClick={() => select((step + 1) % nodes.length)}><ChevronRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}
