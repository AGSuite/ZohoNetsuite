import Image from "next/image";
import Link from "next/link";

const serviceLinks = [
  ["Odoo Consulting", "/odoo/services/consulting"],
  ["Odoo Implementation", "/odoo/services/implementation"],
  ["Odoo Customization", "/odoo/services/customization"],
  ["Odoo Integration", "/odoo/services/integration"],
  ["Odoo Managed Support", "/odoo/services/managed-support"],
];

const companyLinks = [
  ["Home", "/odoo"],
  ["About Us", "/odoo/about-us"],
  ["Odoo Apps", "/odoo/apps"],
  ["Careers", "/odoo/careers"],
  ["Contact Us", "/odoo/contact"],
];

const industryLinks = [
  ["Manufacturing", "/odoo/industries/manufacturing"],
  ["Wholesale & Distribution", "/odoo/industries/wholesale-distribution"],
  ["Retail & eCommerce", "/odoo/industries/retail-ecommerce"],
  ["Professional Services", "/odoo/industries/professional-services"],
  ["Software & Technology", "/odoo/industries/software-technology"],
  ["Transportation & Logistics", "/odoo/industries/transportation-logistics"],
];

function FooterLinkList({ links }: { links: string[][] }) {
  return (
    <ul className="space-y-3">
      {links.map(([label, href]) => (
        <li key={href}>
          <Link prefetch={false} href={href} className="text-sm text-gray-400 transition-colors hover:text-white">{label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function OdooFooter() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link prefetch={false} href="/" aria-label="AGSuite Technologies home">
              <Image src="/images/logos/agsuite_logo.webp" alt="AGSuite Technologies" width={180} height={60} className="mb-4 h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">Your trusted partner for Odoo consulting, implementation, customization, integration, migration, training, and support.</p>

            <div className="mt-6">
              <Image src="/images/logos/odoo-logo.webp" alt="Odoo" width={180} height={60} className="h-12 w-auto object-contain brightness-0 invert opacity-90" />
            </div>

            <div className="mt-6 flex gap-3">
              <a href="https://www.facebook.com/AGSuiteTech" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 transition hover:bg-blue-600"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></a>
              <a href="https://www.instagram.com/agsuitetech/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 transition hover:bg-pink-600"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.675A6.162 6.162 0 1 0 12 18.162 6.162 6.162 0 0 0 12 5.838zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" /></svg></a>
              <a href="https://x.com/agsuite" target="_blank" rel="noopener noreferrer" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 transition hover:bg-black"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
              <a href="https://www.linkedin.com/company/agsuitetech/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 transition hover:bg-blue-700"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM7.119 20.452H3.555V9h3.564v11.452z" /></svg></a>
            </div>

            <div className="mt-6 inline-block rounded-lg bg-white p-1.5 shadow-md">
              <Image src="/images/iso-27001-certified.webp" alt="ISO 27001:2022 ISMS Certified" width={180} height={90} className="h-14 w-auto object-contain" />
            </div>
          </div>

          <div><h2 className="mb-4 text-lg font-bold text-violet-300">Odoo Services</h2><FooterLinkList links={serviceLinks} /></div>
          <div><h2 className="mb-4 text-lg font-bold text-violet-300">Company</h2><FooterLinkList links={companyLinks} /></div>
          <div><h2 className="mb-4 text-lg font-bold text-violet-300">Industries</h2><FooterLinkList links={industryLinks} /></div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-gray-500 md:text-left" suppressHydrationWarning>Copyright © {new Date().getFullYear()} AGSuite Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <Link prefetch={false} href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link><span className="hidden md:inline">|</span>
              <Link prefetch={false} href="/terms-conditions" className="transition hover:text-white">Terms &amp; Conditions</Link><span className="hidden md:inline">|</span>
              <Link prefetch={false} href="/cookie-policy" className="transition hover:text-white">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
