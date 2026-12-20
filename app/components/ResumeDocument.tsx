import React from 'react';
import { RESUME } from '../data/resume';

// On-page resume, laid out like the downloadable PDF (resume-pdf/resume.html).
const NAVY = 'text-[#1f3a5f]';
const LINK = 'text-[#1a56c4] hover:underline';

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className={`${NAVY} text-[15px] sm:text-base font-bold uppercase mt-5 mb-1.5 pb-0.5 border-b-[1.5px] border-[#1f3a5f]`}>
      {children}
    </h4>
  );
}

function Row({ left, right, italic }: { left: React.ReactNode; right: React.ReactNode; italic?: boolean }) {
  const cls = italic ? 'italic text-[#444]' : 'font-bold';
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4 print:flex-row print:justify-between">
      <span className={cls}>{left}</span>
      <span className={`${cls} shrink-0`}>{right}</span>
    </div>
  );
}

export default function ResumeDocument({ hidden }: { hidden: boolean }) {
  const r = RESUME;
  return (
    <article
      id="resume-document"
      aria-label="Raman Kumar Resume"
      className={`${hidden ? 'hidden print:block' : 'block'} bg-white border border-slate-300 rounded-2xl shadow-sm max-w-[210mm] mx-auto px-5 py-7 sm:px-[16mm] sm:py-[14mm] print:border-0 print:shadow-none print:p-0 text-[#222] text-[13px] sm:text-[14px] leading-[1.45] font-[Arial,Helvetica,sans-serif]`}
    >
      <header className="text-center mb-2">
        <h3 className={`${NAVY} text-[26px] sm:text-[30px] font-bold tracking-wide leading-tight`}>{r.name}</h3>
        <p className="font-bold text-[14px] sm:text-[15px] mt-1">
          <span className="whitespace-nowrap">{r.role}</span> &nbsp;|&nbsp; <span className="whitespace-nowrap">{r.experience}</span>
        </p>
        <p className="mt-0.5 flex flex-wrap justify-center gap-x-2">
          <span className="whitespace-nowrap">{r.location}</span>
          <span className="hidden sm:inline print:inline">|</span>
          <a href={`tel:${r.phone.replace(/-/g, '')}`} className="hover:underline whitespace-nowrap">{r.phone}</a>
          <span className="hidden sm:inline print:inline">|</span>
          <a href={`mailto:${r.email}`} className={`${LINK} whitespace-nowrap`}>{r.email}</a>
        </p>
        <p>
          LinkedIn: <a href={r.linkedin.url} target="_blank" rel="noopener noreferrer" className={LINK}>{r.linkedin.label}</a>
        </p>
      </header>

      <Heading>Professional Summary</Heading>
      <p>{r.summary}</p>

      <Heading>Technical Skills</Heading>
      <ul className="list-disc pl-5 space-y-0.5">
        {r.skills.map(s => (
          <li key={s.label}><b>{s.label}:</b> {s.value}</li>
        ))}
      </ul>

      <Heading>Work Experience</Heading>
      {r.jobs.map(j => (
        <div key={j.company} className="mt-2.5 break-inside-avoid">
          <Row left={j.title} right={j.dates} />
          <Row left={j.company} right={j.location} italic />
          <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
            {j.bullets.map(b => <li key={b}>{b}</li>)}
          </ul>
        </div>
      ))}

      <Heading>Selected Projects</Heading>
      <ul className="list-disc pl-5 space-y-0.5">
        {r.projects.map(p => (
          <li key={p.name}>
            <b>{p.name}</b> ({p.note}) –{' '}
            <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${LINK} break-all`}>{p.domain}</a>
          </li>
        ))}
      </ul>

      <Heading>Shopify Stores Delivered</Heading>
      <ul className="list-disc pl-5 sm:columns-2 print:columns-2 gap-6 space-y-0.5">
        {r.shopify.map(s => (
          <li key={s.name} className="break-inside-avoid">
            <b>{s.name}</b> –{' '}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>{s.domain}</a>
          </li>
        ))}
      </ul>
      <p className="italic text-[#555] mt-1">
        Full list of 58+ live websites: <a href="#projects" className={LINK}>see Projects above</a>
      </p>

      <Heading>Education</Heading>
      {r.education.map((e, i) => (
        <div key={e.degree} className={i ? 'mt-1.5' : ''}>
          <Row left={e.degree} right={e.dates} />
          <p className="italic text-[#444]">{e.school} &nbsp;|&nbsp; {e.score}</p>
        </div>
      ))}

      <Heading>Languages</Heading>
      <p>{r.languages}</p>
    </article>
  );
}
