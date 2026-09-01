import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PAGE_DESCRIPTIONS, PAGE_TITLES, SITE } from '@/lib/site';
import { createPageUrl } from './utils';

const navLinks = [
  { name: 'Services', page: 'Services' },
  { name: 'About', page: 'About' },
  { name: 'Capabilities', page: 'Capabilities' },
  { name: 'Contact', page: 'Contact' }
];

const capabilityLinks = [
  { name: 'Capabilities Overview', page: 'Capabilities' },
  { name: 'Knockout Pins', page: 'KnockoutPins' },
  { name: 'Standard KO Pins', page: 'StandardKOPins' },
  { name: 'Custom Punches', page: 'CustomPunches' },
  { name: 'Drill Blanks', page: 'DrillBlanks' },
  { name: 'Medical Tooling', page: 'MedicalTooling' },
  { name: 'Production Grinding', page: 'ProductionGrinding' },
  { name: 'Centerless Grinding', page: 'CenterlessGrinding' },
];

const capabilityPages = capabilityLinks.map((link) => link.page);

function setMeta(name, content, attribute = 'name') {
  if (!content) return;

  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export default function Layout({ children, currentPageName }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const pageTitle = PAGE_TITLES[currentPageName] || currentPageName;
    const title = `${pageTitle} | ${SITE.name}`;
    const description = PAGE_DESCRIPTIONS[currentPageName] || PAGE_DESCRIPTIONS.Home;

    document.title = title;
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
  }, [currentPageName]);

  const isDarkPage = ['Home', 'Services', 'Contact'].includes(currentPageName);
  const isCapabilityPage = capabilityPages.includes(currentPageName);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#151515_0%,#101010_100%)]">
      <nav
        className={`mobile-app-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-slate-950/95 backdrop-blur-xl shadow-sm border-b border-slate-800'
            : isDarkPage ? 'bg-transparent' : 'bg-slate-950/80 backdrop-blur-sm'
        }`}
      >
        <div className="mobile-app-shell max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mobile-app-nav-inner flex h-20 items-center justify-between">
            <Link to={createPageUrl('Home')} className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden sm:h-12 sm:w-12">
                <img
                  src={SITE.logoUrl}
                  alt={`${SITE.name} logo`}
                  className="h-full w-full rounded-md object-contain"
                  loading="eager"
                  decoding="async"
                />
              </span>
              <div className="min-w-0">
                <span className="brand-wordmark block truncate text-base text-white sm:text-xl">Ever Ready</span>
                <p className="mt-1 truncate text-[9px] uppercase tracking-[0.22em] text-white/55 sm:text-[10px] sm:tracking-[0.42em]">Grinding &amp; Pin Manufacturing</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                link.page === 'Capabilities' ? (
                  <div key={link.name} className="group relative">
                    <Link
                      to={createPageUrl(link.page)}
                      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isCapabilityPage
                          ? 'bg-white/10 text-white'
                          : 'text-slate-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-0 top-full z-50 w-64 pt-3 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
                        {capabilityLinks.map((capability) => (
                          <Link
                            key={capability.page}
                            to={createPageUrl(capability.page)}
                            className={`flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                              currentPageName === capability.page
                                ? 'bg-red-500/15 text-red-100'
                                : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            <span>{capability.name}</span>
                            <ChevronRight className="h-4 w-4 text-white/30" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={createPageUrl(link.page)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                      currentPageName === link.page
                        ? 'text-white bg-white/10'
                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Button
                asChild
                size="sm"
                className="ml-3 rounded-full bg-gradient-to-r from-[#9b0b10] to-[#2a0305] px-6 py-2.5 font-semibold text-white shadow-lg shadow-[#9b0b10]/25 hover:from-[#b30d13] hover:to-[#171717]"
              >
                <Link to={createPageUrl('Contact')}>
                  Request a Quote
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

          </div>
        </div>
      </nav>

      <main>{children}</main>

      <div className="mobile-quote-bar md:hidden">
        <a href={`tel:${SITE.phone}`} className="flex min-w-0 items-center gap-3 rounded-2xl bg-white/[0.04] px-3 text-white">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15">
            <Phone className="h-4 w-4 text-red-300" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[10px] uppercase tracking-[0.2em] text-white/45">Call Now</span>
            <span className="block truncate text-sm font-semibold">{SITE.phone}</span>
          </span>
        </a>
        <Button asChild className="rounded-2xl bg-gradient-to-r from-[#9b0b10] to-[#2a0305] px-4 text-white shadow-lg shadow-[#9b0b10]/25">
          <Link to={createPageUrl('Contact')}>Quote</Link>
        </Button>
      </div>

      <footer className="mobile-footer-safe border-t border-white/8 bg-[linear-gradient(180deg,rgba(42,3,5,0.95),rgba(18,18,18,1))]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid gap-12 md:grid-cols-4 mb-14">
            <div className="md:col-span-2">
              <div className="mb-6">
                <span className="brand-wordmark text-white text-2xl">Ever Ready</span>
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-white/45">Grinding &amp; Pin Manufacturing, LLC</p>
              </div>
              <p className="max-w-lg leading-relaxed text-slate-300">
                Precision tooling and grinding services for knockout pins, drill blanks, custom punches, production grinding,
                centerless grinding, and medical tooling.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Knockout Pins', 'Custom Punches', 'Bar Grinding', 'Centerless Grinding', 'Medical Tooling'].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={createPageUrl(link.page)} className="text-slate-400 transition-colors hover:text-[#d46d71]">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-slate-400">
                {SITE.addressLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li><a href={`tel:${SITE.phone}`} className="transition-colors hover:text-[#d46d71]">{SITE.phone}</a></li>
                <li><a href={`mailto:${SITE.email}`} className="transition-colors hover:text-[#d46d71]">{SITE.email}</a></li>
                <li>Fax: {SITE.fax}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 md:flex-row">
            <p className="text-slate-500 text-sm">(c) {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            {/* <div className="flex gap-6 text-sm">
              <a href={`mailto:${SITE.email}`} className="text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href={`tel:${SITE.phone}`} className="text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  );
}
