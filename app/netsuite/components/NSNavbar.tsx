"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { comparisonButton, redGradient } from '../netsuite-vs-sap-business-one/buttonStyles';
import { navItemsNetSuite as navItems } from '@/app/components/navDataNetSuite';

import dynamic from 'next/dynamic';

const DesktopDropdown = dynamic(() => import('./NavbarDropdowns').then(mod => mod.DesktopDropdown));
const DesktopMegaMenu = dynamic(() => import('./NavbarDropdowns').then(mod => mod.DesktopMegaMenu));

const comparisonOrder = ['Solutions', 'Services', 'About Us'];
const comparisonItems = navItems
  .filter(({ title }) => comparisonOrder.includes(title))
  .sort((a, b) => comparisonOrder.indexOf(a.title) - comparisonOrder.indexOf(b.title));
const consultationButton = `${comparisonButton} whitespace-nowrap text-sm`;

const NavbarNetSuite = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMegaMenu, setOpenMegaMenu] = useState<string | null>('NETSUITE');
  const [openNavbar, setOpenNavbar] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const closeTimeout = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(media.matches);
    const handleResize = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };
    window.addEventListener('scroll', handleScroll);
    media.addEventListener('change', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      media.removeEventListener('change', handleResize);
    };
  }, []);

  const isHomePage = pathname === '/' || pathname === '/netsuite';
  const alwaysScrolled = !isHomePage;

  const toggleNavbar = () => {
    setOpenNavbar(!openNavbar);
  };

  const isComparison = pathname === '/netsuite/netsuite-vs-sap-business-one';
  const visibleItems = isComparison ? comparisonItems : navItems;
  const desktopMenu = (
    <nav className="hidden lg:flex items-center gap-1">
      {visibleItems.map((item) => (
        <div
          key={item.title}
          className="relative dropdown-container"
          onKeyDown={!isComparison ? undefined : (event) => {
            if (event.key === 'Escape') {
              setOpenDropdown(null);
              event.currentTarget.querySelector('button')?.focus();
            }
          }}
          onBlur={!isComparison ? undefined : (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
          }}
          onMouseEnter={() => {
            if (closeTimeout.current) clearTimeout(closeTimeout.current);
            setOpenDropdown(item.title);
            if (item.title === 'Solutions') setOpenMegaMenu('NETSUITE');
          }}
          onMouseLeave={() => {
            closeTimeout.current = setTimeout(() => {
              setOpenDropdown(null);
              setOpenMegaMenu(null);
            }, 150);
          }}
        >
          <button
            type="button"
            aria-expanded={openDropdown === item.title}
            onClick={!isComparison ? undefined : () => {
              if (item.title === 'Solutions') setOpenMegaMenu('NETSUITE');
              setOpenDropdown(item.title);
            }}
            className={`flex items-center gap-1.5 whitespace-nowrap py-2 transition-colors ${isComparison
              ? 'rounded-lg px-3 text-sm font-semibold text-slate-800 hover:bg-red-50 hover:text-red-700 aria-expanded:text-red-700 xl:px-4 xl:text-base'
              : 'px-4 text-base font-medium text-gray-900 duration-300 hover:text-blue-600'}`}
          >
            {item.title}
            {item.children.length > 0 && (
              <svg className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.title ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>

          {/* Dropdown for non-Solutions */}
          {isDesktop && item.title !== 'Solutions' && item.children.length > 0 && openDropdown === item.title && (
            <DesktopDropdown item={item} setOpenDropdown={setOpenDropdown} />
          )}

          {/* Mega Menu for Solutions */}
          {isDesktop && item.title === 'Solutions' && openDropdown === 'Solutions' && (
            <DesktopMegaMenu
              item={item}
              openMegaMenu={openMegaMenu}
              setOpenMegaMenu={setOpenMegaMenu}
              setOpenDropdown={setOpenDropdown}
            />
          )}
        </div>
      ))}

    </nav>
  );

  if (isComparison) {
    return (
      <header className="sticky top-0 z-[100] bg-white text-[#102640] shadow-sm [&_.dropdown-container>.fixed]:max-h-[calc(100dvh-5rem)] [&_.dropdown-container>.fixed]:overflow-y-auto">
        <div className="mx-auto grid h-20 max-w-[1450px] grid-cols-[1fr_auto_auto] items-center gap-3 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/netsuite" aria-label="AGSuite NetSuite home" className="justify-self-start" onClick={() => setOpenNavbar(false)}>
            <Image src="/images/logos/agsuite-logo.webp" width={200} height={70} alt="AGSuite Technologies" priority className="h-[70px] w-28 object-contain sm:w-[200px]" />
          </Link>
          <div className="hidden items-center gap-4 md:flex xl:gap-8">
            {desktopMenu}
            <Link href="/netsuite/free-consultation" className={consultationButton + ' inline-flex'} onClick={() => setOpenNavbar(false)}>
              Get Free Consultation
            </Link>
          </div>
          <div className="col-start-3 flex items-center justify-end gap-3">
            <Image
              src="/images/netsuiteimages/netsuitelogos/netsuiteblack.webp"
              width={384} height={117}
              alt="Oracle NetSuite Solution Partner"
              priority
              className="h-11 w-24 object-contain min-[375px]:w-28 sm:w-[136px]"
            />
            <button type="button" aria-label="Toggle navigation" aria-expanded={openNavbar} aria-controls="comparison-links" onClick={toggleNavbar} className={`${redGradient} rounded-lg p-2 text-white lg:hidden`}>
              {openNavbar ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {openNavbar && (
          <nav id="comparison-links" aria-label="NetSuite mobile" className="absolute inset-x-0 top-20 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-white px-5 pb-5 shadow-lg lg:hidden">
            {comparisonItems.map((item) => (
              <details key={item.title} className="border-b border-slate-200">
                <summary className="cursor-pointer py-4 font-semibold">{item.title}</summary>
                {item.children.map((child) => (
                  <div key={child.href} className="pl-3">
                    <Link prefetch={false} href={child.href} className="block py-3 font-medium text-sky-800" onClick={toggleNavbar}>{child.label}</Link>
                    {child.megaMenu?.categories.map((category) => (
                      <details key={category.title} className="pl-3">
                        <summary className="cursor-pointer py-3">{category.title}</summary>
                        {category.items.map((link) => (
                          <Link key={link.label} href={link.href} prefetch={false} onClick={toggleNavbar} className="block py-3 pl-4 text-sm text-slate-600">{link.label}</Link>
                        ))}
                      </details>
                    ))}
                  </div>
                ))}
              </details>
            ))}
            <Link href="/netsuite/free-consultation" className={consultationButton + ' mt-4 flex md:hidden'} onClick={toggleNavbar}>Get Free Consultation</Link>
          </nav>
        )}
      </header>
    );
  }
  const isStudio = pathname.includes('/studio');

  if (isStudio) return null;
  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-[100] h-20 bg-white shadow-sm flex items-center">
        <div className="max-w-[1450px] mx-auto px-6 w-full flex items-center justify-between">
          <div className="w-32 h-10 bg-gray-100 animate-pulse rounded" />
          <div className="hidden lg:flex gap-4">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-20 h-4 bg-gray-100 animate-pulse rounded" />)}
          </div>
          <div className="w-24 h-10 bg-gray-100 animate-pulse rounded" />
        </div>
      </header>
    );
  }


  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] h-20 transition-all duration-300 ${isScrolled || alwaysScrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'}`}>
      <div className="max-w-[1450px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link
          prefetch={false}
          href="/netsuite#hero"
          aria-label="Home"
          onClick={(e) => {
            if (window.location.pathname === '/netsuite') {
              const hero = document.getElementById('hero');
              if (hero) {
                e.preventDefault();
                hero.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }
          }}
        >
          <Image
            src="/images/logos/agsuite-logo.webp"
            alt="AGSuite Logo"
            width={240}
            height={80}
            priority
            fetchPriority="high"
            className="w-[240px] h-[80px] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        {desktopMenu}

        {/* Right Buttons */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* NetSuite Next AI Button */}
          <div className="hidden sm:block relative group">
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#13FFAA] via-[#1E67C6] to-[#CE84CF] blur-sm opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse" />
            <Link
              prefetch={false}
              href="/netsuite/next-ai"
              className="relative px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm flex items-center gap-2 border border-slate-200 shadow-lg hover:scale-105 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent font-extrabold">
                NetSuite Next AI
              </span>
            </Link>
          </div>

          <button
            onClick={toggleNavbar}
            className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'bg-gray-100' : 'bg-gray-100/10'} text-gray-900`}
            aria-label="Toggle mobile menu"
          >
            {openNavbar ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            )}
          </button>

          <div className="hidden lg:block relative group">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-purple-500 blur-md opacity-50 group-hover:opacity-100 transition duration-500" />
            <Link prefetch={false} href="/netsuite/contact" className="relative px-6 py-2.5 rounded-xl bg-gray-900 text-white font-bold text-sm flex items-center gap-2">
              Get Started
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {openNavbar && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 overflow-y-auto p-5">
          <div className="space-y-4">
            {/* NetSuite Next AI Mobile Button */}
            <div className="pb-2">
              <Link
                prefetch={false}
                href="/netsuite/next-ai"
                className="flex items-center justify-center gap-2 w-full py-3 bg-white text-slate-900 font-extrabold text-sm rounded-xl border border-slate-200 shadow-md"
                onClick={() => setOpenNavbar(false)}
              >
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent font-extrabold">
                  NetSuite Next AI
                </span>
              </Link>
            </div>
            {navItems.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-4">
                <button
                  className="w-full flex items-center justify-between text-lg font-bold text-gray-900 py-2"
                  onClick={() => setOpenMobileSection(openMobileSection === item.title ? null : item.title)}
                >
                  {item.title}
                  <svg className={`w-5 h-5 transition-transform ${openMobileSection === item.title ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>

                {openMobileSection === item.title && (
                  <div className="mt-2 space-y-1 pl-4">
                    {item.children.map((child, i) => (
                      <Link prefetch={false} key={i} href={child.href} className="block py-2 text-sm text-gray-600 font-medium" onClick={() => setOpenNavbar(false)}>{child.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-2">
              <Link prefetch={false} href="/netsuite/next-ai" className="block w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center font-bold rounded-xl shadow-md" onClick={() => setOpenNavbar(false)}>✨ NetSuite Next AI</Link>
              <Link prefetch={false} href="/netsuite/contact" className="block w-full py-3 bg-gray-900 text-white text-center font-bold rounded-xl" onClick={() => setOpenNavbar(false)}>Request a Demo</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbarNetSuite;




