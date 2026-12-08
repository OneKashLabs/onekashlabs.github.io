import {useEffect, useState, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import AskAbout from '@site/src/components/AskAbout';
import '../css/home.css';

const KASHCAL = 'https://kashcal.onekash.org';
const KASHPASS = 'https://kashpass.onekash.org';
const KASHCAKE = 'https://kashcake.onekash.org';
const KASHMOS = 'https://kashmos.com';
const SIGHTINGS = 'https://kash.onekash.org';
const MCP = 'https://mcp.onekash.org';
const DEVLOOP = 'https://devloop.onekash.org';
const SPONSOR = 'https://github.com/sponsors/one-kash';

/**
 * Returns the mailto link for an optional subject, built only after load so the address never
 * appears in the page's HTML for scrapers to read.
 */
function useMail(): (subject?: string) => string {
  const [address, setAddress] = useState<string | null>(null);
  useEffect(() => setAddress(['kash', 'onekash.org'].join('@')), []);
  return (subject) =>
    address ? `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}` : '#';
}

type Pair = readonly [label: string, value: string];
type App = {
  id: 'cal' | 'pass' | 'cake';
  name: string;
  line: string;
  site: string;
  icon: string;
  kash: string;
  facts: readonly Pair[];
  get: readonly Pair[];
};

// The same four facts for every app, each taken from that app's own site.
const APPS: readonly App[] = [
  {
    id: 'cal',
    name: 'KashCal',
    line: 'All your calendars in one app.',
    site: KASHCAL,
    icon: 'kashcal.webp',
    kash: 'kash-mug.webp',
    facts: [['Internet', 'Your calendars only'], ['Account', 'None'], ['Tracking', 'None'], ['License', 'Apache-2.0']],
    get: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=org.onekash.kashcal'],
      ['F-Droid', 'https://f-droid.org/packages/org.onekash.kashcal/'],
      ['GitHub', 'https://github.com/KashCal/KashCal'],
    ],
  },
  {
    id: 'pass',
    name: 'KashPass',
    line: 'Your KeePass vault, on your phone.',
    site: KASHPASS,
    icon: 'kashpass.webp',
    kash: 'kash-badge.webp',
    facts: [['Internet', 'None'], ['Account', 'None'], ['Tracking', 'None'], ['License', 'AGPL-3.0']],
    // Play installs need the test group first; the beta page walks through it.
    get: [['Google Play', `${KASHPASS}/beta/`], ['GitHub', 'https://github.com/OneKashLabs/KashPass']],
  },
  {
    id: 'cake',
    name: 'KashCake',
    line: 'Never forget a Cake Day.',
    site: KASHCAKE,
    icon: 'kashcake.webp',
    kash: 'kash-cake.webp',
    facts: [['Internet', 'None'], ['Account', 'None'], ['Tracking', 'None'], ['License', 'Apache-2.0']],
    get: [['Google Play', `${KASHCAKE}/beta/`], ['GitHub', 'https://github.com/OneKashLabs/KashCake']],
  },
];

type Offer = {name: string; who: string; what: string; action: string; subject: string; primary: boolean};

const OFFERS: readonly Offer[] = [
  {
    name: 'Your own app',
    who: 'Organizations that want an app under their own name',
    what: 'Rebrand one of our apps with your name and the features you need, within its license',
    action: 'Contact us',
    subject: 'Your own app',
    primary: true,
  },
  {
    name: 'Our apps for your team',
    who: 'Teams that want private tools they control',
    what: 'Set them up and teach your team to run them',
    action: 'Contact us',
    subject: 'Our apps for your team',
    primary: true,
  },
  {
    name: 'App bootcamp',
    who: 'Anyone who wants to build an app',
    what: 'Teach you, from first screen to app store',
    action: 'Join the waitlist',
    subject: 'Bootcamp waitlist',
    primary: false,
  },
];

type Item = {name: string; line: string; href: string; icon: string | null};

const TOOLS: readonly Item[] = [
  {name: 'iCloud Calendar MCP', line: 'Connect AI to your iCloud Calendar.', href: MCP, icon: 'mcp.webp'},
  {name: 'devloop', line: 'Spec, plan, and build, with independent review.', href: DEVLOOP, icon: 'devloop.webp'},
  {name: 'Kashmos sky API', line: 'Daily sky data. Free under CC BY.', href: `${KASHMOS}/api/`, icon: 'kashmos.webp'},
];

// Every product, the same list the app sites show under "More from OneKash Labs".
const EVERYTHING: readonly Item[] = [
  {name: 'KashCal', line: 'All your calendars in one app.', href: KASHCAL, icon: 'kashcal.webp'},
  {name: 'KashPass', line: 'Your KeePass vault, on your phone.', href: KASHPASS, icon: 'kashpass.webp'},
  {name: 'KashCake', line: 'Never forget a Cake Day.', href: KASHCAKE, icon: 'kashcake.webp'},
  {name: 'Kashmos', line: 'Let the cosmos decide.', href: KASHMOS, icon: 'kashmos.webp'},
  // No app icon: its mark is the gold star on the night sky.
  {name: 'Kash Sightings', line: 'Every Kash drawing, numbered and dated.', href: SIGHTINGS, icon: null},
  {name: 'iCloud Calendar MCP', line: 'Connect AI to your iCloud Calendar.', href: MCP, icon: 'mcp.webp'},
  {name: 'devloop', line: 'Spec, plan, and build, with independent review.', href: DEVLOOP, icon: 'devloop.webp'},
];

export default function Home(): ReactNode {
  const mail = useMail();
  const url = useBaseUrlUtils().withBaseUrl;
  const img = (name: string) => url(`/home/${name}`);
  // Plain ids aren't seen by the build's anchor check; the navbar and 404 footer link to these.
  const links = useBrokenLinks();
  for (const id of ['apps', 'work', 'developers', 'kash']) links.collectAnchor(id);
  return (
    <Layout
      title="Private, open-source apps"
      description="OneKash Labs makes KashCal, KashPass, and KashCake: private, open-source Android apps with no accounts, ads, or tracking. We also build apps for teams."
      noFooter
      wrapperClassName="okh">
      <Head>
        <html className="okh-page" />
        {/* Brand first on the home page; Layout would append it after the title. */}
        <title>OneKash Labs: private, open-source apps</title>
        <meta property="og:title" content="OneKash Labs: private, open-source apps" />
      </Head>

      {/* The top bar stays put while the page scrolls, as on every OneKash Labs site. */}
      <header className="topbar">
        <div className="wrap top">
          <a className="name" href="/">
            <img src={img('logo.svg')} alt="" width={34} height={34} />
            OneKash Labs
          </a>
          <nav aria-label="Sections">
            <a href="#apps">Apps</a>
            <a href="#work">Work with us</a>
            <a href="#developers">Developers</a>
            <a href="#kash">Kash</a>
          </nav>
          <a className="support" href={SPONSOR}>
            Support our work
          </a>
          <NavbarColorModeToggle className="theme-toggle" />
        </div>
      </header>

      <div className="wrap">
        <section className="opening">
          <div>
            <h1>
              Kash is on a mission.
              <br /> It’s a private one.
            </h1>
            <p>Want in? Start with an app.</p>
            <div className="btns">
              <a className="btn solid" href="#apps">
                See the apps
              </a>
              <a className="btn" href="#work">
                Work with us
              </a>
            </div>
          </div>
          <img className="hero-kash" src={img('kash-hero.webp')} alt="Kash, the OneKash Labs alien, waving" width={440} height={420} />
        </section>

        <section className="part" id="apps" aria-labelledby="apps-h">
          <h2 id="apps-h">Our apps</h2>
          <div className="apps">
            {APPS.map((app) => (
              <article key={app.id} className={`app ${app.id}`}>
                <div className="face">
                  <img className="icon" src={img(app.icon)} alt="" width={48} height={48} />
                  <h3>
                    {/* This link covers the whole card; the store links sit above it. */}
                    <a className="site" href={app.site}>
                      {app.name}
                    </a>
                  </h3>
                  <p className="line">{app.line}</p>
                  <img className="kash" src={img(app.kash)} alt="" width={190} height={181} loading="lazy" decoding="async" />
                </div>
                <dl>
                  {app.facts.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="get">
                  {app.get.map(([label, href]) => (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="band" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h">Work with us</h2>
          <div className="offers">
            {OFFERS.map((offer) => (
              <article key={offer.name} className="offer">
                <div className="face">
                  <h3>{offer.name}</h3>
                </div>
                <dl>
                  <div>
                    <dt>For</dt>
                    <dd>{offer.who}</dd>
                  </div>
                  <div>
                    <dt>We</dt>
                    <dd>{offer.what}</dd>
                  </div>
                </dl>
                <div className="go">
                  <a className={offer.primary ? 'btn solid' : 'btn'} href={mail(offer.subject)}>
                    {offer.action}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="how">
            <h3>How a project works</h3>
            <ol>
              <li>Tell us what you need.</li>
              <li>We agree on scope and price.</li>
              <li>We build it, set it up, and hand it over.</li>
            </ol>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="part" id="developers" aria-labelledby="dev-h">
          <h2 id="dev-h">For developers</h2>
          <div className="tools">
            {TOOLS.map((tool) => (
              <a key={tool.name} className="tool" href={tool.href}>
                {tool.icon && <img src={img(tool.icon)} alt="" width={44} height={44} loading="lazy" decoding="async" />}
                <span>
                  <strong>{tool.name}</strong>
                  <span>{tool.line}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>

      <section className="night" id="kash" aria-labelledby="kash-h">
        <div className="wrap">
          <img
            className="night-kash"
            src={img('kash-space.webp')}
            alt="Kash cheering, with space showing through Kash's belly"
            width={400}
            height={382}
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 id="kash-h">Meet Kash</h2>
            <p className="lead">Kash is a furry alien who lives in orbit and appears in every app we make.</p>
            <div className="places">
              <a className="place" href={KASHMOS}>
                <strong>
                  <img src={img('kashmos.webp')} alt="" width={32} height={32} loading="lazy" decoding="async" />
                  Kashmos
                </strong>
                <span>Kash settles small decisions by reading the real night sky.</span>
              </a>
              <a className="place" href={SIGHTINGS}>
                <strong>
                  <span className="star" aria-hidden="true">
                    ✦
                  </span>
                  Kash Sightings
                </strong>
                <span>Every Kash drawing, numbered and dated.</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
        <section className="more" aria-labelledby="more-h">
          <h2 id="more-h">Everything we make</h2>
          <ul>
            {EVERYTHING.map((item) => (
              <li key={item.name}>
                <a className="more-item" href={item.href}>
                  {item.icon ? (
                    <img src={img(item.icon)} alt="" width={40} height={40} loading="lazy" decoding="async" />
                  ) : (
                    <span className="star-tile" aria-hidden="true">
                      ✦
                    </span>
                  )}
                  <span>
                    <strong>{item.name}</strong>
                    <span>{item.line}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className="base">
          <nav aria-label="OneKash Labs">
            <a href={mail()}>Contact us</a>
            <a href="https://github.com/OneKashLabs">GitHub</a>
            <a href={SPONSOR}>Support our work</a>
          </nav>
          <AskAbout />
          <p>Built with love in Austin by OneKash Labs.</p>
        </div>
        </div>
      </footer>
    </Layout>
  );
}
