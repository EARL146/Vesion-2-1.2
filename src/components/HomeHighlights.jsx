import React from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATES, TOOLS } from '../data/site';
import { BrandIcon } from './Icons';

export function DailyDrivers() {
  return (
    <div className="home__tools">
      <div className="home__tools-head">
        <span className="home__tools-eyebrow">Daily drivers</span>
        <span className="home__tools-label">Tools I work with</span>
      </div>
      <div className="tools-bar" role="list" aria-label="Daily tools">
        {TOOLS.map((tool) => (
          <div key={tool.name} className="tools-bar__item" role="listitem"
            aria-label={tool.name} title={tool.name}>
            <span className="tools-bar__tile">
              <BrandIcon item={tool} size={26} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const previews = ['cert-13', 'cert-02', 'cert-15', 'cert-05', 'cert-01', 'cert-04', 'cert-07', 'cert-06']
  .map((id) => CERTIFICATES.find((cert) => cert.id === id))
  .filter(Boolean);

export function CredentialOrbit() {
  return (
    <span className="cred-orbit" aria-hidden="true">
      <span className="cred-orbit__center"><Award strokeWidth={1.8} /></span>
      {previews.map((cert, index) => (
        <span key={cert.id} className="cred-orbit__tile" style={{
          '--angle': `${(index + 0.5) / previews.length}turn`,
          '--delay': `${index * 18}ms`
        }}>
          <img src={cert.thumb} alt="" loading="lazy" decoding="async" />
        </span>
      ))}
    </span>
  );
}
