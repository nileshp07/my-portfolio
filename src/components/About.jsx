import {
  CAREER_START,
  GITHUB_USERNAME,
  certifications,
  education,
  profile,
  skillGroups,
} from '../data/portfolio.js';
import { experienceYears } from '../lib/dates.js';
import { useLocalTime } from '../hooks/useLocalTime.js';
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from './ui/Icons.jsx';
import { Reveal } from './ui/Reveal.jsx';
import { SectionHeader } from './ui/SectionHeader.jsx';
import { Chip } from './ui/TechIcon.jsx';
import './About.css';

export function About() {
  const years = experienceYears(CAREER_START);
  const time = useLocalTime(profile.timezone);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          kicker="About"
          title="Full-stack by practice."
          subtitle="Product-focused by habit."
        />

        <div className="bento">
          <Reveal className="bento__card bento__story">
            <p className="bento__lead">
              I&apos;m a full-stack developer at <strong>{profile.company}</strong> in Pune. Over the
              last {years}+ years I&apos;ve worked on DexERP, a multi-tenant ERP in which every
              organization shapes its own forms, workflows and permissions.
            </p>
            <p>
              I like owning a feature end to end: the <strong>data model and access rules</strong>,
              the API behind it, and the <strong>React interface</strong> people use. Day to day,
              that means configurable forms, dashboards, mobile features and getting LLMs to return
              output a program can trust.
            </p>
            <p>
              I&apos;m currently going deeper on system design and DevOps, working toward taking a
              product from idea to production on my own.
            </p>
            <div className="bento__cta">
              <p>Want to talk through any of this work?</p>
              <a className="btn btn--ghost btn--sm" href="#contact">
                Get in touch
                <ArrowRight />
              </a>
            </div>
          </Reveal>

          <Reveal className="bento__card bento__profile" delay={80}>
            <div className="profile__id">
              <img
                className="profile__avatar"
                src={`https://github.com/${GITHUB_USERNAME}.png?size=112`}
                alt=""
                width="52"
                height="52"
                loading="lazy"
              />
              <div>
                <p className="profile__name">{profile.name}</p>
                <p className="profile__role">
                  {profile.role} · {profile.company}
                </p>
              </div>
            </div>
            <div className="profile__clock">
              <p className="profile__time tnum">{time}</p>
              <p className="profile__zone">
                Local time in {profile.location} ({profile.timezoneLabel})
              </p>
            </div>
          </Reveal>

          <Reveal className="bento__card bento__now" delay={140}>
            <h3 className="bento__title">Right now</h3>
            <dl className="now-list">
              <div>
                <dt className="label">Building</dt>
                <dd>Multi-tenant products at {profile.company}</dd>
              </div>
              <div>
                <dt className="label">Core stack</dt>
                <dd>React, TypeScript, Node.js and Firebase</dd>
              </div>
              <div>
                <dt className="label">Learning</dt>
                <dd>System design and DevOps</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="bento__card bento__tools">
            <h3 className="bento__title">
              Toolbox
              <span className="muted">
                {skillGroups.reduce((n, g) => n + g.items.length, 0)} tools
              </span>
            </h3>
            <div className="tools">
              {skillGroups.map((group) => (
                <div key={group.label} className="tools__row">
                  <p className="tools__label">{group.label}</p>
                  <ul className="chips">
                    {group.items.map((item) => (
                      <Chip key={item} label={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="bento__card bento__edu" delay={80}>
            <span className="edu__icon" aria-hidden="true">
              <GraduationCap />
            </span>
            <h3 className="bento__title">Education</h3>
            <p className="edu__degree">{education.degree}</p>
            <p className="edu__school">
              {education.school} · {education.period}
            </p>
            <p className="edu__grade">
              <span className="tnum">{education.grade}</span> CGPA
            </p>

            <h3 className="bento__title edu__certs-title">Certifications</h3>
            <ul className="certs">
              {certifications.map((c) => (
                <li key={c.title}>
                  <a className="cert" href={c.link} target="_blank" rel="noreferrer">
                    <Award className="cert__icon" />
                    <span className="cert__text">
                      <span className="cert__title">{c.title}</span>
                      <span className="cert__issuer">{c.issuer} · Verified</span>
                    </span>
                    <ArrowUpRight className="cert__go" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
