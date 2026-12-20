import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Camera,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  Mail,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

export type LegalSectionType = 'privacy' | 'terms' | 'disclaimer' | 'credits';

interface LegalPageProps {
  section: LegalSectionType;
}

const TABS: { id: LegalSectionType; label: string; path: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy', icon: Lock },
  { id: 'terms', label: 'Terms of Use', path: '/terms', icon: Scale },
  { id: 'disclaimer', label: 'Scientific Disclaimer', path: '/disclaimer', icon: ShieldAlert },
  { id: 'credits', label: 'Image Credits', path: '/credits', icon: Camera },
];

const SCIENTIFIC_DATA_SOURCES = [
  {
    code: '14.1',
    name: 'NASA — National Aeronautics and Space Administration',
    url: 'https://www.nasa.gov/',
    summary: 'United States federal space agency.',
    topics: 'Planetary information, space missions, Earth science, solar system research, exoplanets, astrophysics, scientific imagery, and 3D assets.',
  },
  {
    code: '14.2',
    name: 'ISRO — Indian Space Research Organisation',
    url: 'https://www.isro.gov.in/',
    summary: 'India’s national space agency.',
    topics: 'Chandrayaan missions, Mars Orbiter Mission (Mangalyaan), Aditya-L1, Gaganyaan, Indian space exploration, and mission imagery.',
  },
  {
    code: '14.3',
    name: 'ESA — European Space Agency',
    url: 'https://www.esa.int/',
    summary: 'Intergovernmental space exploration & research organization.',
    topics: 'Space missions, galaxy imagery, Webb telescope resources, Earth observation, and astronomy discoveries.',
  },
  {
    code: '14.4',
    name: 'JAXA — Japan Aerospace Exploration Agency',
    url: 'https://global.jaxa.jp/',
    summary: 'Japan’s national aerospace and space agency.',
    topics: 'Hayabusa asteroid missions, Akatsuki Venus mission, planetary exploration, and space research data.',
  },
  {
    code: '14.5',
    name: 'NASA Exoplanet Archive',
    url: 'https://exoplanetarchive.ipac.caltech.edu/',
    summary: 'Astronomical database operated by Caltech with NASA.',
    topics: 'Confirmed exoplanets, discovery methods, orbital parameters, host stars, and exoplanet catalogues.',
  },
  {
    code: '14.6',
    name: 'JPL Small-Body Database',
    url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html',
    summary: 'Jet Propulsion Laboratory small-body reference.',
    topics: 'Asteroids, comets, orbital elements, physical properties, and small-body tracking.',
  },
  {
    code: '14.7',
    name: 'SIMBAD Astronomical Database',
    url: 'https://simbad.cds.unistra.fr/',
    summary: 'Operated by Centre de Données astronomiques de Strasbourg.',
    topics: 'Star identification, galaxy metadata, astronomical object references, and scientific measurements.',
  },
  {
    code: '14.8',
    name: 'ESASky',
    url: 'https://sky.esa.int/',
    summary: 'ESA scientific discovery full-sky portal.',
    topics: 'Full-sky maps, multi-wavelength astronomical imagery, deep-space observations, and object coordinates.',
  },
  {
    code: '14.9',
    name: 'ESO Science Archive',
    url: 'https://archive.eso.org/',
    summary: 'European Southern Observatory data repository.',
    topics: 'Galaxy observations, nebula imagery, stellar observations, and astronomical research data.',
  },
  {
    code: '14.10',
    name: 'NASA Earthdata',
    url: 'https://www.earthdata.nasa.gov/',
    summary: 'NASA Earth Observing System Data portal.',
    topics: 'Earth observation, climate measurements, atmospheric profiles, ocean data, and satellite telemetry.',
  },
  {
    code: '14.11',
    name: 'NOAA — National Oceanic and Atmospheric Administration',
    url: 'https://www.noaa.gov/',
    summary: 'US atmospheric, oceanic, and space weather agency.',
    topics: 'Atmospheric science, ocean measurements, geomagnetic information, and environmental observations.',
  },
  {
    code: '14.12',
    name: 'USGS — United States Geological Survey',
    url: 'https://www.usgs.gov/',
    summary: 'Earth science and planetary mapping agency.',
    topics: 'Earth geology, geophysical measurements, natural resources, and geological research.',
  },
  {
    code: '14.13',
    name: 'IAU — International Astronomical Union',
    url: 'https://www.iau.org/',
    summary: 'International astronomical nomenclature authority.',
    topics: 'Astronomical naming conventions, planetary classifications, definitions, and scientific nomenclature.',
  },
  {
    code: '14.14',
    name: 'Additional Public Scientific Archives',
    url: 'https://www.universefacts.space/sources',
    summary: 'Illustrative, non-exhaustive directory.',
    topics: 'We may reference additional universities, peer-reviewed research publications, biodiversity databases (GBIF, iNaturalist, IUCN), and publicly available archives.',
  },
];

export const LegalPage: React.FC<LegalPageProps> = ({ section }) => {
  const { t } = useTranslation('common');
  return (
    <div className="w-full space-y-5 pb-8">
      <div className="space-y-3">
        <div className="eyebrow">
          <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>{t('legal.eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
          {t(`legal.titles.${section}`)}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {t('legal.lastUpdated')}{' '}
          <a dir="ltr" href="https://www.universefacts.space/" className="text-sky-600 dark:text-sky-400 hover:underline font-mono">
            https://www.universefacts.space/
          </a>
        </p>
      </div>

      {/* Section Switcher Tabs */}
      <nav aria-label={t('legal.eyebrow')} className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === section;
          return (
            <Link
              key={tab.id}
              to={tab.path}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${active
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900/75 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t(`legal.tabs.${tab.id}`)}</span>
            </Link>
          );
        })}
      </nav>

      {/* Content */}
      <article className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {section === 'privacy' && (
          <div className="space-y-7">
            {/* Effective & Metadata Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Platform</span>
                <strong className="text-slate-900 dark:text-white">UniverseFacts</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Effective Date</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Last Updated</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Grievance Email</span>
                <a href="mailto:imbhuvi91@gmail.com" className="font-bold text-sky-700 dark:text-cyan-300 hover:underline break-all">
                  imbhuvi91@gmail.com
                </a>
              </div>
            </div>

            {/* Section Jump Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a href="#privacy-data" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 1–12 · Privacy &amp; Data
              </a>
              <a href="#platform-sources" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 13–14 · Sources (NASA, ISRO, ESA, JAXA)
              </a>
              <a href="#ip-grievance" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 15–25 · Accuracy, Copyright &amp; Contact
              </a>
            </div>

            <div id="privacy-data" className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  1. Introduction
                </h2>
                <p>
                  Welcome to UniverseFacts. UniverseFacts ("we", "our", "us", or the "Platform") is an independent educational and informational platform designed to make knowledge about the universe, astronomy, space exploration, planets, galaxies, stars, Earth science and scientific discoveries accessible to everyone.
                </p>
                <p>
                  Our platform provides educational content, scientific information, facts, images, illustrations, research references, statistics, interactive features and other informational resources gathered from publicly accessible sources, scientific databases, space agencies and other third-party resources.
                </p>
                <p>
                  We believe in transparency, responsible information sharing and respect for intellectual property and individual privacy. This Privacy Policy explains how information may be collected, used, processed, stored, disclosed and protected when you access or use our website. By accessing or using UniverseFacts, you acknowledge that you have had the opportunity to read this Privacy Policy. If you do not agree with this policy, please discontinue using the platform.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  2. Information We Collect
                </h2>
                <p>We aim to collect only information reasonably necessary to operate, maintain, secure and improve UniverseFacts.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">2.1 Information You Provide</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">Information you may voluntarily submit when interacting with our platform:</p>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      <li>Name or username and email address.</li>
                      <li>Account registration or profile information (where available).</li>
                      <li>Messages, enquiries, feedback and content correction requests.</li>
                      <li>Bug reports, technical support requests and other voluntary submissions.</li>
                    </ul>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      You are responsible for ensuring submitted information is accurate and does not unnecessarily contain another person’s personal data.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">2.2 Automatically Collected Information</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">Technical information automatically logged by hosting infrastructure and services:</p>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      <li>IP address, browser type/version, device type and operating system.</li>
                      <li>Approximate geographic region and referring website.</li>
                      <li>Pages visited, navigation activity, access date and time.</li>
                      <li>Technical logs, error reports, performance and diagnostic data.</li>
                    </ul>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Used to maintain website functionality, identify technical faults, prevent abuse and improve performance.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">2.3 Cookies and Similar Technologies</h3>
                  <p className="text-xs">
                    UniverseFacts or its service providers may use cookies, local storage, session storage and similar technologies for essential functionality, user authentication and session management, saving interface preferences (theme and language), security and fraud prevention, performance monitoring, and aggregate analytics. You can manage cookies through your browser settings; disabling essential cookies may affect some features. Where required by law, we obtain consent before using non-essential cookies.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  3. How We Use Information
                </h2>
                <p>Information collected through UniverseFacts may be used for legitimate operational purposes:</p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>To provide and maintain website services and interactive features.</li>
                  <li>To manage user accounts, where available.</li>
                  <li>To respond to reader enquiries, feedback and content correction reports.</li>
                  <li>To investigate reported scientific or technical inaccuracies.</li>
                  <li>To improve website design, accessibility, localization and user experience.</li>
                  <li>To identify, diagnose and resolve technical bugs and downtime.</li>
                  <li>To prevent spam, automated abuse, unauthorized access and malicious activity.</li>
                  <li>To maintain platform security and communicate important service updates.</li>
                  <li>To comply with applicable legal obligations.</li>
                </ol>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  We do not use personal information for purposes unrelated to operating our platform without an appropriate legal basis.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  4. Third-Party Services
                </h2>
                <p>
                  UniverseFacts may rely on third-party infrastructure, hosting, database/storage, analytics/performance monitoring, anti-abuse security, email/communication providers, payment processors (if introduced), and external scientific APIs. These providers process data under their own privacy policies; we do not control third-party privacy practices and recommend reviewing their applicable policies.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  5. Data Sharing and Disclosure
                </h2>
                <p>We do not sell users’ personal information as a commercial product. Limited disclosures may occur only for:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Service providers:</strong> Trusted infrastructure partners operating and maintaining the platform.</li>
                  <li><strong>Legal requirements:</strong> Compliance with applicable law, court orders, or lawful government requests.</li>
                  <li><strong>Security and protection:</strong> Investigating fraud, unauthorized access, security incidents, or misuse.</li>
                  <li><strong>Business changes:</strong> Merger, acquisition, restructuring, or operational transfer under applicable law.</li>
                  <li><strong>User direction:</strong> When you specifically request or authorize a disclosure.</li>
                </ul>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    6. Data Storage and Security
                  </h2>
                  <p className="text-xs">
                    We apply HTTPS encryption, access controls, database safeguards, suspicious-activity monitoring, security updates and backup/recovery procedures. However, no electronic system or online transmission is 100% immune from vulnerabilities or technical failure, and to the extent permitted by law we do not warrant absolute security.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    7. Data Retention and Deletion
                  </h2>
                  <p className="text-xs">
                    We retain information only as long as reasonably necessary for operational, security, fraud-prevention, account, or legal purposes. When no longer required, data may be deleted or anonymized. You may contact us to request access, correction, or deletion of personal data subject to legal exceptions.
                  </p>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    8. User Privacy Rights
                  </h2>
                  <p className="text-xs">
                    Depending on your jurisdiction, you may request access to, correction of, or erasure of applicable personal data, withdraw consent where processing relies on consent, raise a grievance, or pursue statutory remedies by contacting us.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    9. Children’s Privacy
                  </h2>
                  <p className="text-xs">
                    UniverseFacts does not knowingly collect personal information from children in violation of applicable privacy laws. Where parental consent is required by law, we follow those requirements, and parents or guardians may contact us to remove inappropriately submitted data.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  10. External Links, 11. International Processing &amp; 12. Policy Updates
                </h2>
                <p>
                  UniverseFacts links to external space agencies, archives and educational portals whose content, uptime and privacy policies we do not control; visiting them is at your discretion under their terms. Cloud and service infrastructure may process technical data across international borders with appropriate legal safeguards. We may revise this policy periodically and publish the updated date above without overriding mandatory statutory notice or consent rules.
                </p>
              </section>
            </div>

            {/* Part II: Platform Information & Content Disclaimer */}
            <div id="platform-sources" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-cyan-400">
                  Additional Platform Information &amp; Content Disclaimer
                </span>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  13. Nature of Our Platform
                </h2>
                <p>
                  UniverseFacts is an independent educational and informational platform organizing, explaining and visualizing publicly accessible data from government organizations, space agencies, scientific institutions, astronomy databases and peer-reviewed archives. We do not claim to be an official government or research agency, nor the original creator of every external record displayed.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  14. Third-Party Scientific Data Sources
                </h2>
                <p>
                  We aim to attribute original sources wherever reasonably possible, including the following agencies and databases:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SCIENTIFIC_DATA_SOURCES.map((src) => (
                    <div
                      key={src.code}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-mono font-bold text-sky-700 dark:text-cyan-400">
                            {src.code}
                          </span>
                          <a
                            href={src.url}
                            target={src.url.startsWith('http') ? '_blank' : undefined}
                            rel={src.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                          >
                            <Globe className="w-3 h-3" />
                            <span>Official Site</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                          {src.name}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{src.summary}</p>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 pt-1.5 border-t border-slate-200 dark:border-white/5">
                        {src.topics}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="ip-grievance" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  15. Accuracy, Completeness and Reliability of Information
                </h2>
                <p>
                  Scientific understanding evolves continuously through new discoveries, revised telescope measurements and updated databases. Statistics may differ across institutions, visual scales or colors may be illustrative, and accidental formatting or human errors may occur. <strong>We do not guarantee that every piece of information on UniverseFacts is completely accurate, current or error-free at all times.</strong> Content is provided strictly for general education and should not substitute for primary peer-reviewed literature or professional verification.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  16. Images, Media and Intellectual Property
                </h2>
                <p>
                  Media assets come from public-domain archives, Creative Commons licences, open-access institutional releases, or credited third-party sources. We do not claim ownership of third-party materials, nor does referencing NASA, ISRO, ESA, JAXA, ESO, NOAA, USGS or IAU imply endorsement. Users should inspect the original licensor’s terms before redistributing or commercially reusing third-party media.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  17. Copyright and Content Removal Requests
                </h2>
                <p>
                  If you believe any image, illustration or text displayed on UniverseFacts infringes your copyright, trademark, or rights, please contact us with: (1) your name and email, (2) identification of the material, (3) the relevant UniverseFacts URL, (4) evidence of ownership or authorization, (5) a description of the concern, and (6) your requested resolution. We review legitimate claims promptly and may remove, update, attribute, or restrict affected material without limiting any statutory legal rights.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  18. Content Corrections &amp; Constructive Feedback
                </h2>
                <p>
                  If you spot outdated statistics, incorrect planetary or biological values, misleading descriptions, broken citations, or attribution issues, please report them through our{' '}
                  <Link to="/contact" className="text-sky-600 dark:text-sky-400 hover:underline font-medium">
                    Contact page
                  </Link>
                  . Our preferred approach is to investigate genuine reports directly and correct or properly attribute material constructively, without restricting any rights available under applicable law.
                </p>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    19. No Professional Advice &amp; 20. Limitation of Responsibility
                  </h2>
                  <p className="text-xs">
                    Published material does not constitute scientific, medical, legal, financial, safety-critical, or official government advice. To the maximum extent permitted by applicable law, all content is provided on an "AS IS" and "AS AVAILABLE" basis without liability for inaccuracies, external database changes, temporary outages, or force-majeure interruptions (excluding non-excludable liability such as fraud or wilful misconduct).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    21. User Responsibility, 22. Availability &amp; 23. Governing Law
                  </h2>
                  <p className="text-xs">
                    Users remain responsible for verifying critical claims via primary sources and respecting third-party licences. We may update, suspend, or modify features as the platform evolves. This Privacy Policy shall be interpreted in accordance with the applicable laws of India, subject to mandatory consumer and privacy rights under local law.
                  </p>
                </div>
              </section>

              {/* Section 24 & 25 Contact & Final Notice */}
              <section className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    24. Contact and Grievance Resolution &amp; 25. Final Notice
                  </h2>
                  <p className="text-xs sm:text-sm">
                    For privacy questions, grievance resolution, copyright notices, or scientific correction requests, please include the relevant page URL and a clear description when contacting us. Our objective is not to claim we are always right—our objective is to make scientific knowledge accessible, acknowledge mistakes openly, and continuously improve.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <a
                    href="mailto:imbhuvi91@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-500"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>imbhuvi91@gmail.com</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Open Contact Form</span>
                  </Link>
                  <Link
                    to="/sources"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Sources Directory</span>
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 pt-2 border-t border-sky-200/70 dark:border-white/10">
                  UniverseFacts — Explore the Universe. Understand Everything. · © 2026 UniverseFacts. All rights reserved, subject to applicable third-party rights and licences.
                </p>
              </section>
            </div>
          </div>
        )}

        {section === 'terms' && (
          <div className="space-y-7">
            {/* Metadata Header */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Platform</span>
                <strong className="text-slate-900 dark:text-white">UniverseFacts</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Effective Date</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Last Updated</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Support Email</span>
                <a href="mailto:imbhuvi91@gmail.com" className="font-bold text-sky-700 dark:text-cyan-300 hover:underline break-all">
                  imbhuvi91@gmail.com
                </a>
              </div>
            </div>

            {/* Jump Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a href="#terms-scope" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 1–6 · Scope &amp; Scientific Sources
              </a>
              <a href="#terms-ip-conduct" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 7–12 · IP, Takedowns &amp; Conduct
              </a>
              <a href="#terms-liability-contact" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 13–25 · Availability, Law &amp; Contact
              </a>
            </div>

            <div id="terms-scope" className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  1. Introduction and Agreement
                </h2>
                <p>
                  Welcome to UniverseFacts. These Terms of Use ("Terms", "Terms of Service", or "Agreement") govern your access to and use of the UniverseFacts website, pages, interactive tools, content, and associated services. UniverseFacts ("we", "our", "us", or "Platform") is an independent educational platform focused on astronomy, space exploration, planets, galaxies, stars, Earth science, and scientific discoveries.
                </p>
                <p>
                  By accessing, browsing, or using UniverseFacts, you agree to comply with these Terms alongside our{' '}
                  <Link to="/privacy" className="text-sky-600 dark:text-sky-400 hover:underline font-medium">
                    Privacy Policy
                  </Link>
                  . If you do not agree, please discontinue using the website.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  2. About UniverseFacts
                </h2>
                <p>
                  UniverseFacts makes scientific knowledge accessible through organized facts, planetary statistics, deep-space dossiers (galaxies, stars, black holes, nebulae, exoplanets), space mission timelines, scientific imagery, interactive simulations, cosmic &amp; planetary evolution chapters, Earth science resources, and external archive links. Unless explicitly stated otherwise, UniverseFacts is not an official representative, affiliate, or authorized publication of NASA, ISRO, ESA, JAXA, or any government or scientific agency.
                </p>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    3. Eligibility &amp; Acceptable Use
                  </h2>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li>Use the platform strictly for lawful purposes without disrupting services.</li>
                    <li>Respect the intellectual property and licensing rights of others.</li>
                    <li>Provide accurate information when submitting enquiries or reports.</li>
                    <li>Follow parental/guardian consent rules where required by applicable law.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    4. Educational &amp; Informational Purpose
                  </h2>
                  <p className="text-xs">
                    Content supports general learning and exploration and is not official government guidance, scientific certification, professional, medical, legal, financial, or safety-critical operational advice. Always consult authoritative primary publications and qualified specialists when formal verification is needed.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  5. Accuracy and Reliability of Content
                </h2>
                <p>
                  Scientific knowledge evolves continually through new telescope data, revised measurements, and updated databases. Statistics may differ across sources, illustrations may be conceptual rather than exact, and formatting or automated processing errors can occur. <strong>UniverseFacts does not guarantee that all information is completely accurate, current, complete, or error-free at all times.</strong> Where possible, original institutional references are linked for independent verification.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  6. Third-Party Information and External Sources
                </h2>
                <p>
                  UniverseFacts references publicly accessible archives including NASA, ISRO, ESA, JAXA, the NASA Exoplanet Archive, JPL Small-Body Database, SIMBAD, ESASky, ESO Science Archive, NASA Earthdata, NOAA, USGS, IAU, and peer-reviewed journals. Original data remain governed by their owners’ licences; referencing an institution or linking to its archive never implies endorsement or sponsorship.
                </p>
              </section>
            </div>

            <div id="terms-ip-conduct" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  7. Intellectual Property and Ownership
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">7.1 UniverseFacts Original Content</h3>
                    <p className="text-xs">
                      Subject to third-party rights, original layouts, explanatory copy, educational presentations, graphics, interactive components, software, branding, and curated compilations are protected by IP laws and may not be commercially exploited or substantially republished without authorization.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">7.2 Third-Party Media &amp; 7.3 Trademarks</h3>
                    <p className="text-xs">
                      Displayed photos, datasets, and diagrams remain under their creators’ public-domain, Creative Commons, open-source, or agency terms; NASA, ISRO, ESA, JAXA, and other names/marks remain their owners’ trademarks referenced solely for identification and attribution.
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  8. Copyright Infringement &amp; Takedown Requests
                </h2>
                <p>
                  If you believe content on UniverseFacts infringes your copyright or licence, please contact us directly first with: (1) your name and email, (2) description of the protected work, (3) the UniverseFacts URL, (4) proof of ownership or authorization, (5) explanation of the infringement, and (6) requested resolution. We investigate genuine claims promptly to correct attribution, replace, remove, or restrict material while preserving all statutory rights available to rights holders.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  9. User Submissions and Feedback
                </h2>
                <p>
                  When submitting enquiries, bug reports, or scientific corrections, you confirm your submission is accurate, lawful, and within your rights to share. You retain ownership of original ideas or text you submit while granting UniverseFacts a non-exclusive, worldwide, royalty-free permission to review and use non-confidential feedback to investigate and improve the platform, with personal data handled under our Privacy Policy.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  10. Prohibited Activities &amp; 11. Account Responsibilities
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">10.1–10.5 Prohibited Conduct</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>Unauthorized Access:</strong> Bypassing auth/security controls or probing restricted admin routes.</li>
                      <li><strong>Website Abuse:</strong> Malware, denial-of-service, API abuse, or disrupting other visitors.</li>
                      <li><strong>Automated Misuse:</strong> Circumventing rate limits or unlawful bulk scraping.</li>
                      <li><strong>IP &amp; Fraud Violations:</strong> Stripping copyright notices, impersonation, or fraudulent claims.</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">11. Accounts &amp; 12. External Services</h3>
                    <p>
                      Where accounts exist, keep credentials confidential and report suspected unauthorized access promptly; we may suspend accounts for abuse or security risks. External links are governed by their operators’ terms, uptime, security, and privacy policies.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div id="terms-liability-contact" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    13. Availability &amp; 14. No Warranty
                  </h2>
                  <p className="text-xs">
                    We strive to keep UniverseFacts operational, but maintenance, hosting/API disruptions, updates, or security incidents may cause temporary downtime. To the maximum extent permitted by law, all services are provided "AS IS" and "AS AVAILABLE" without implied warranties of uninterrupted uptime or universal accuracy, without excluding mandatory consumer rights.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    15. Limitation of Liability &amp; 16. Indemnification
                  </h2>
                  <p className="text-xs">
                    To the maximum extent allowed by law, UniverseFacts is not liable for indirect, incidental, or consequential losses from reliance on educational content, calculation bugs, third-party outages, or interruptions outside reasonable control (except non-excludable liability like fraud or wilful misconduct). You remain responsible for claims directly caused by your unlawful use, Term breach, or IP infringement.
                  </p>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    17. Privacy, 18. Updates &amp; 19. Suspension
                  </h2>
                  <p className="text-xs">
                    Data handling is governed by our <Link to="/privacy" className="text-sky-600 dark:text-sky-400 hover:underline font-medium">Privacy Policy</Link>. We may update features and revise these Terms by updating the date above, subject to statutory notice rules, and may suspend or restrict access where needed for abuse, legal compliance, or security.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    20. Force Majeure · 21–24. Severability, Whole Agreement &amp; Governing Law
                  </h2>
                  <p className="text-xs">
                    No liability applies for force-majeure outages beyond reasonable control. Invalid terms are minimally severed; delay is no waiver; these Terms plus our Privacy Policy form the entire agreement; governed by the applicable laws of India and competent Indian courts without limiting mandatory statutory rights.
                  </p>
                </div>
              </section>

              {/* Section 25 Contact & Final Acknowledgement */}
              <section className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    25. Contact Information &amp; Final Acknowledgement
                  </h2>
                  <p className="text-xs sm:text-sm">
                    UniverseFacts makes cosmic and scientific education engaging while acknowledging that discoveries evolve and mistakes can happen. For copyright claims or scientific corrections, include the affected URL, disputed statement, and authoritative source reference.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <a
                    href="mailto:imbhuvi91@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-500"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>imbhuvi91@gmail.com</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Contact Page</span>
                  </Link>
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <Lock className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Privacy Policy</span>
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 pt-2 border-t border-sky-200/70 dark:border-white/10">
                  Thank you for exploring the universe with us. · UniverseFacts — Explore the Universe. Understand Everything. · © 2026 UniverseFacts. All rights reserved, subject to applicable third-party rights and licences.
                </p>
              </section>
            </div>
          </div>
        )}

        {section === 'disclaimer' && (
          <div className="space-y-7">
            {/* Metadata Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Platform</span>
                <strong className="text-slate-900 dark:text-white">UniverseFacts</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Effective Date</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Last Updated</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Support Email</span>
                <a href="mailto:imbhuvi91@gmail.com" className="font-bold text-sky-700 dark:text-cyan-300 hover:underline break-all">
                  imbhuvi91@gmail.com
                </a>
              </div>
            </div>

            <div className="scientific-disclaimer text-xs sm:text-sm text-amber-950 dark:text-amber-200">
              <strong>Editorial Accuracy Notice:</strong> Every planetary figure, cosmological scale, IUCN conservation rating, and species range cites its institutional source where available; unmeasured parameters are explicitly labeled <em>Unknown</em> or <em>Not well studied</em>.
            </div>

            {/* Jump Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a href="#disc-general" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 1–4 · Accuracy &amp; Data Sources
              </a>
              <a href="#disc-media" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 5–8 · Images, AI Tools &amp; Estimates
              </a>
              <a href="#disc-liability" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 9–15 · Corrections &amp; Contact
              </a>
            </div>

            <div id="disc-general" className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  1. General Disclaimer
                </h2>
                <p>
                  UniverseFacts is an independent educational and informational platform dedicated to making knowledge about astronomy, space exploration, planets, galaxies, stars, black holes, Earth science, and scientific discoveries accessible to everyone. All articles, facts, statistics, images, illustrations, visualizations, and interactive tools are provided for general educational purposes. <strong>UniverseFacts does not guarantee that every piece of information published on the platform is completely accurate, current, complete, or error-free.</strong>
                </p>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    2. Independent Educational Platform
                  </h2>
                  <p className="text-xs">
                    Unless expressly stated otherwise, UniverseFacts is not affiliated with, sponsored by, endorsed by, or officially associated with NASA, ISRO, ESA, JAXA, Caltech/IPAC, JPL, SIMBAD, ESO, NOAA, USGS, IAU, or any government, university, or scientific organization. All organizations retain their own trademarks, identities, and authority.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    3. Accuracy of Scientific Information
                  </h2>
                  <p className="text-xs">
                    Scientific knowledge evolves as new telescope measurements, mission data, and peer-reviewed papers emerge. Figures may become outdated, differ across observatories, simplify complex concepts, or carry transcription/calculation errors. Always verify critical figures via primary research papers and official agency databases.
                  </p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  4. Third-Party Data and Information Sources
                </h2>
                <p>
                  We reference publicly accessible databases and archives—we do not own, operate, or control external repositories, and referencing a source does not guarantee uninterrupted external availability:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SCIENTIFIC_DATA_SOURCES.map((src) => (
                    <div
                      key={`disc-${src.code}`}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1 flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-display font-bold text-slate-900 dark:text-white">
                          {src.name}
                        </h3>
                        <a
                          href={src.url}
                          target={src.url.startsWith('http') ? '_blank' : undefined}
                          rel={src.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                        >
                          <span>Source</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{src.topics}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div id="disc-media" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  5. Images, Photographs and Visual Materials
                </h2>
                <p>
                  Visual media may come from government space agencies, observatories, public-domain or open-access archives, Creative Commons licences, third-party creators, or original UniverseFacts illustrations. Public online visibility does not remove copyright restrictions—verify the original licence before reusing or commercially distributing any third-party media.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      5.1 Illustrative &amp; Artistic Representations
                    </h3>
                    <p className="text-xs">
                      Many cosmic structures cannot be directly imaged at true scale or physical color. Artist impressions, 3D WebGL models, simulations, conceptual diagrams, and enhanced multi-wavelength plates support comprehension and should not be read as literal photographs unless labeled as Real Photograph / Scientific Observation.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      5.2 Image Attribution
                    </h3>
                    <p className="text-xs">
                      Where reasonably possible, we identify the original creator, mission, observatory, archive URL, and licence directly beneath media frames. Contact us immediately if an attribution or permission requires correction.
                    </p>
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    6. AI-Generated &amp; Computer-Generated Content
                  </h2>
                  <p className="text-xs">
                    Digital tools, procedural graphics, or AI-assisted illustrations may be used to help explain complex phenomena. Automated or computer-generated illustrations can contain unintended artifacts and must never be interpreted as independently verified telescope evidence or raw photographs.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    7. Scientific Calculations &amp; Interactive Tools
                  </h2>
                  <p className="text-xs">
                    Interactive comparators, converters, and physics estimators rely on user inputs, simplified mathematical models, published constants, and numerical rounding. Outputs are educational estimates—verify calculations independently before academic, engineering, or research use.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  8. No Professional or Official Advice
                </h2>
                <p>
                  Nothing on UniverseFacts constitutes professional scientific certification, official government guidance, medical/health advice, wildlife handling advice, legal or investment advice, engineering certification, astrometric navigation, or safety-critical operational instructions.
                </p>
              </section>
            </div>

            <div id="disc-liability" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    9. External Links &amp; 10. Limitation of Liability
                  </h2>
                  <p className="text-xs">
                    We do not control external sites, their uptime, security, accuracy, or privacy terms. To the maximum extent permitted by applicable law, UniverseFacts provides content on an "AS IS" and "AS AVAILABLE" basis without liability for reliance on inaccurate/outdated figures, tool rounding, external outages, or events beyond reasonable control (except non-excludable liability like fraud or wilful misconduct).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    11. Independent Verification &amp; 14. Changes
                  </h2>
                  <p className="text-xs">
                    We encourage verifying critical facts with primary institutional publications, checking publication dates, and confirming media licences prior to reuse. We update this Disclaimer periodically with a revised Last Updated date as features, datasets, and legal requirements evolve.
                  </p>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    12. Reporting Incorrect Information
                  </h2>
                  <p className="text-xs">
                    Notice a broken citation, outdated statistic, or faulty calculation? Share the affected UniverseFacts URL, the disputed text, and the authoritative reference so we can investigate and update constructively first, without restricting any statutory legal rights.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    13. Copyright &amp; IP Complaints
                  </h2>
                  <p className="text-xs">
                    If you believe any asset on UniverseFacts infringes your copyright, trademark, or licence, send details identifying the original work, page URL, and proof of rights. We review legitimate notices promptly to correct attribution, replace, or remove content without limiting statutory remedies.
                  </p>
                </div>
              </section>

              {/* Section 15 Contact & Final Acknowledgement */}
              <section className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    15. Contact Information &amp; Final Acknowledgement
                  </h2>
                  <p className="text-xs sm:text-sm">
                    UniverseFacts is built around curiosity, transparency, attribution, and continuous improvement. Our commitment is to make scientific knowledge accessible, respect original sources, welcome corrections, and improve wherever we can.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <a
                    href="mailto:imbhuvi91@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-500"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>imbhuvi91@gmail.com</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Contact Form</span>
                  </Link>
                  <Link
                    to="/sources"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Sources Directory</span>
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 pt-2 border-t border-sky-200/70 dark:border-white/10">
                  Thank you for being part of UniverseFacts. · UniverseFacts — Explore the Universe. Understand Everything. · © 2026 UniverseFacts. All rights reserved, subject to applicable third-party rights and licences.
                </p>
              </section>
            </div>
          </div>
        )}

        {section === 'credits' && (
          <div className="space-y-7">
            {/* Metadata Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Platform</span>
                <strong className="text-slate-900 dark:text-white">UniverseFacts</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Last Updated</span>
                <strong className="text-slate-900 dark:text-white">20 December 2026</strong>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Directory</span>
                <Link to="/sources" className="font-bold text-sky-700 dark:text-cyan-300 hover:underline">
                  /sources
                </Link>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Attribution Support</span>
                <a href="mailto:imbhuvi91@gmail.com" className="font-bold text-sky-700 dark:text-cyan-300 hover:underline break-all">
                  imbhuvi91@gmail.com
                </a>
              </div>
            </div>

            {/* Jump Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a href="#credits-agencies" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 1–2 · Agencies
              </a>
              <a href="#credits-archives" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 3–5 · Archives, Earth &amp; IAU
              </a>
              <a href="#credits-media" className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 border border-slate-200 dark:border-white/10">
                Sections 6–13 · Media, Open Source &amp; Contact
              </a>
            </div>

            <div id="credits-agencies" className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  1. Acknowledgement
                </h2>
                <p>
                  UniverseFacts is built on the collective knowledge, discoveries, and contributions of scientists, astronomers, space agencies, researchers, educators, photographers, and open-data communities worldwide. <strong>Science is a collective effort, and we believe the sources behind knowledge deserve recognition.</strong>
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  2. Space Agencies and Scientific Organizations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SCIENTIFIC_DATA_SOURCES.slice(0, 4).map((agency) => (
                    <div
                      key={`cred-${agency.code}`}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                            {agency.name}
                          </h3>
                          <a
                            href={agency.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                          >
                            <span>Website</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{agency.summary}</p>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 pt-1.5 border-t border-slate-200 dark:border-white/5">
                        <strong>Referenced:</strong> {agency.topics}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div id="credits-archives" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="space-y-3">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  3. Astronomy Databases · 4. Earth Science · 5. IAU Standards
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SCIENTIFIC_DATA_SOURCES.slice(4, 14).map((db) => (
                    <div
                      key={`cred-db-${db.code}`}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1 flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-display font-bold text-slate-900 dark:text-white">
                          {db.name}
                        </h3>
                        <a
                          href={db.url}
                          target={db.url.startsWith('http') ? '_blank' : undefined}
                          rel={db.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-sky-700 dark:text-sky-400 hover:underline shrink-0"
                        >
                          <span>Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <strong>Used for:</strong> {db.topics}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div id="credits-media" className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    6. Images, Illustrations &amp; Media Credits
                  </h2>
                  <p className="text-xs">
                    Space photographs, planetary renders, JWST/Hubble deep-field plates, Wikimedia Commons &amp; iNaturalist wildlife photos, 3D models, and custom diagrams retain the copyrights and licensing terms of their creators and institutions. Public visibility never removes attribution requirements—check the original source licence before commercial reuse.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    7. Open Data &amp; 8. Open-Source Software
                  </h2>
                  <p className="text-xs">
                    UniverseFacts leverages publicly accessible scientific data alongside open-source libraries, web frameworks, and developer tooling (each governed by its maintainers’ respective open-source licences). Publicly accessible resources should still be checked at their origin for reuse terms.
                  </p>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    9. Original UniverseFacts Contributions
                  </h2>
                  <p className="text-xs">
                    Original educational explanations, UI layouts, interactive laboratories, custom visual diagrams, software modules, and branding remain attributable to UniverseFacts without claiming ownership over underlying third-party research, imagery, or institutional datasets.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white">
                    10. Attribution Corrections &amp; 11. No Endorsement
                  </h2>
                  <p className="text-xs">
                    Creators, researchers, and copyright holders can request attribution updates or removals constructively by sharing the page URL, work title, and licence proof. Listing NASA, ISRO, ESA, JAXA, ESO, NOAA, USGS, IAU, GBIF, or iNaturalist acknowledges sources only and never implies sponsorship or endorsement.
                  </p>
                </div>
              </section>

              {/* Section 12 & 13 Note of Gratitude & Contact */}
              <section className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    12. Note of Gratitude &amp; 13. Contact Us
                  </h2>
                  <p className="text-xs sm:text-sm">
                    We extend sincere appreciation to every scientist, mission engineer, database maintainer, photographer, developer, and reader who helps keep knowledge accessible. <strong>Knowledge grows when it is shared, sources are acknowledged, and mistakes are corrected.</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <Link
                    to="/sources"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-500"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>View Full Source Directory</span>
                  </Link>
                  <a
                    href="mailto:imbhuvi91@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>imbhuvi91@gmail.com</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                    <span>Report Attribution Update</span>
                  </Link>
                </div>

                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 pt-2 border-t border-sky-200/70 dark:border-white/10">
                  UniverseFacts — Explore the Universe. Understand Everything. · © 2026 UniverseFacts. All rights reserved, subject to applicable third-party rights, licences, and permissions.
                </p>
              </section>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
