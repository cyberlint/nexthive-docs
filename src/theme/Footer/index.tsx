import React from 'react';
import Link from '@docusaurus/Link';
import { FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa';
import styles from './styles.module.css';

const techTracks = [
  { title: 'Agentic AI Engineering', href: 'https://hives.africa/tracks/ai' },
  { title: 'Data Engineering', href: 'https://hives.africa/tracks/data' },
  { title: 'Cloud Architecture', href: 'https://hives.africa/tracks/cloud' },
  { title: 'Cybersecurity Ops', href: 'https://hives.africa/tracks/security' },
  { title: 'Business Intelligence', href: 'https://hives.africa/tracks/bi' },
];

const ecosystem = [
  { title: 'The Arena', href: 'https://hives.africa/activities' },
  { title: 'Hives', href: 'https://hives.africa/community/hives' },
  { title: 'The Vanguard', href: 'https://hives.africa/vanguard' },
  { title: 'Signal Graph', href: 'https://hives.africa/community' },
  { title: 'Verifiable Portfolios', href: 'https://hives.africa/portfolio' },
  { title: 'Tech Tracks', href: 'https://hives.africa/courses' },
];

const company = [
  { title: 'Our Manifesto', href: 'https://hives.africa/manifesto' },
  { title: 'Hire NextHive Builders', href: 'https://hives.africa/hire' },
  { title: 'Enterprise Partners', href: 'https://hives.africa/partners' },
  { title: 'Transparency & Trust', href: 'https://hives.africa/trust' },
  { title: 'Careers', href: 'https://hives.africa/careers' },
];

const legal = [
  { title: 'Privacy Policy', href: 'https://hives.africa/privacy' },
  { title: 'Terms of Ecosystem', href: 'https://hives.africa/terms' },
  { title: 'Verification Standards', href: 'https://hives.africa/standards' },
  { title: 'DPA', href: 'https://hives.africa/dpa' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* BRAND */}
        <div className={styles.brand}>
          <h2 className={styles.title}>
            The Pan-African <br />
            <span className={styles.gradient}>Career Accelerator.</span>
          </h2>
          <p className={styles.subtitle}>
            Learn in the language you think in. Build solutions for real African challenges. Prove your competency on the immutable ledger.
          </p>

          <div className={styles.newsletter}>
            <input placeholder="Enter your email" />
            <button>→</button>
          </div>
        </div>

        {/* LINKS */}
        <div className={styles.grid}>
          
          <div>
            <h3>Tech Tracks</h3>
            {techTracks.map(l => (
              <a key={l.href} href={l.href}>{l.title}</a>
            ))}
          </div>

          <div>
            <h3>Ecosystem</h3>
            {ecosystem.map(l => (
              <a key={l.href} href={l.href}>{l.title}</a>
            ))}
          </div>

          <div>
            <h3>Company</h3>
            {company.map(l => (
              <a key={l.href} href={l.href}>{l.title}</a>
            ))}
          </div>
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <div className={styles.legal}>
            <p>© {new Date().getFullYear()} NextHive</p>
            <div className={styles.legalLinks}>
              {legal.map(l => (
                <a key={l.href} href={l.href}>{l.title}</a>
              ))}
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://twitter.com/nexthive_hq"><FaTwitter size={16} /></a>
            <a href="https://www.linkedin.com/company/nexthive"><FaLinkedin size={16} /></a>
            <a href="https://www.facebook.com/nexthive"><FaFacebook size={16} /></a>
            <a href="https://www.tiktok.com/@nexthive_hq"><FaTiktok size={16} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}