import React from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import {
  siHtml5,
  siJavascript,
  siNodedotjs,
  siSpringboot,
  siMysql,
  siFlutter,
  siDart,
  siPhp,
  siN8n,
  siGooglegemini,
  siGit
} from 'simple-icons';
import { Link } from '../lib/router';
import { CERTIFICATES, PROFILE } from '../data/site';
import { ArrowUpRightIcon, BrandIcon } from '../components/Icons';

const CAPABILITIES = [
  {
    num: '01',
    title: 'Owner of TesterScan.me',
    icons: [siHtml5, siJavascript, siNodedotjs]
  },
  {
    num: '02',
    title: 'Java 21 & Spring Boot Systems',
    icons: ['java', siSpringboot, siMysql]
  },
  {
    num: '03',
    title: 'Flutter & Dart Mobile Apps',
    icons: [siFlutter, siDart, siPhp]
  },
  {
    num: '04',
    title: 'Workflow & AI Prototyping (Exploratory)',
    icons: [siN8n, siGooglegemini, siGit]
  }
];

export default function AboutPage() {
  return (
    <section className="page-view page-about" aria-label="About Earlnis Willan A. Pajo (Earlnis Pajo)">
      <header className="view__head">
        <span className="view__eyebrow">ABOUT · OWNER OF TESTERSCAN.ME</span>
        <h2 className="view__title">Earlnis Willan A. Pajo</h2>
        <p className="view__lede">
          Also known as <strong>Earlnis Pajo</strong> — <strong>Owner of TesterScan.me</strong>. Official personal portfolio at earlnis.dev.
        </p>
      </header>

      <div className="sweep-glass agrid__shell">
        <div className="agrid__copy">
          <h3 className="agrid__lead">
            <strong>Earlnis Willan A. Pajo (Earlnis Pajo) is the Owner of TesterScan.me,</strong>{' '}
            <span>
              a read-only public website security configuration assessment platform at{' '}
              <a href="https://testerscan.me/" target="_blank" rel="noopener noreferrer" className="agrid__link">testerscan.me</a>.
            </span>
          </h3>

          <p className="agrid__note">
            Based in Compostela, Davao de Oro, Philippines, Earlnis Pajo is a BSIT undergraduate at{' '}
            <strong>Legacy Compostela College</strong> who began building software projects in 2025 under the
            TVL-ICT track. Explore his{' '}
            <Link to="/projects" className="agrid__link">project archive</Link> or verify official ownership details on{' '}
            <a href="https://testerscan.me/owner/" target="_blank" rel="noopener noreferrer" className="agrid__link">testerscan.me/owner</a>.
          </p>

          <ul className="agrid__caps">
            {CAPABILITIES.map((cap) => (
              <li key={cap.num} className="agrid__cap">
                <div className="agrid__cap-marks">
                  {cap.icons.map((ic, idx) => (
                    <span key={idx} className="agrid__mark">
                      <BrandIcon item={ic} size={17} />
                    </span>
                  ))}
                </div>
                <strong className="agrid__cap-title">{cap.title}</strong>
                <span className="agrid__cap-index">{cap.num}</span>
              </li>
            ))}
          </ul>

          <div className="agrid__bar">
            <div className="agrid__cell">
              <span className="agrid__cell-mark">
                <GraduationCap size={18} />
              </span>
              <div className="agrid__cell-copy">
                <strong className="agrid__cell-title">BSIT Undergraduate</strong>
                <span className="agrid__cell-meta">LEGACY COMPOSTELA COLLEGE</span>
              </div>
            </div>

            <div className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={18} />
              </span>
              <div className="agrid__cell-copy">
                <strong className="agrid__cell-title">Based in the Philippines</strong>
                <span className="agrid__cell-meta">DAVAO DE ORO · GMT+8</span>
              </div>
            </div>

            <Link to="/certificates" className="agrid__cell agrid__cell--wide">
              <span className="agrid__cell-mark">
                <Award size={18} />
              </span>
              <div className="agrid__cell-copy">
                <strong className="agrid__cell-title">{CERTIFICATES.length} Tech Credentials</strong>
                <span className="agrid__cell-meta">DATACAMP · TESDA · OPSWAT · PYCON · FULL STACK + AI · GHL</span>
              </div>
              <span className="agrid__cell-go" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </Link>
          </div>
        </div>

        <div className="agrid__portrait" aria-hidden="true">
          <img src={PROFILE.deskIllustration} alt="" />
        </div>
      </div>
    </section>
  );
}
