"use client";
import { usePathname } from "next/navigation";
import { NETSUITE_COMPARISON_PATH } from "@/app/lib/routes";
import Link from "next/link";
import Image from "next/image";
import LocalizationFooter from "@/app/agsuite-india-localization-for-netsuite/components/LocalizationFooter";

export default function NetSuiteFooter() {
    const pathname = usePathname();
    const isStudio = pathname?.includes('/studio');

    if (isStudio) return null;
    if (pathname === NETSUITE_COMPARISON_PATH) return <LocalizationFooter reserveScrollButtonSpace />;

    return (

        <footer className="bg-gradient-to-b from-slate-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info with Logo */}
                    <div className="lg:col-span-1">
                        <div className="mb-6">
                            {/* AGSuite Logo */}
                            <Link prefetch={false} href="/">
                                <Image
                                    src="/images/logos/agsuite_logo.webp"
                                    alt="AGSuite Technologies"
                                    width={180}
                                    height={60}
                                    className="h-12 w-auto mb-4"
                                />
                            </Link>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Your trusted partner for Oracle NetSuite ERP implementation, customization, and support. Empowering businesses to scale efficiently.
                            </p>
                        </div>

                        {/* NetSuite Partner Badge */}
                        <div className="mb-6">
                            <Image
                                src="/images/netsuiteimages/netsuitelogos/netsuitepartner1.webp"
                                alt="NetSuite Partner"
                                width={180}
                                height={60}
                                className="h-12 w-auto brightness-0 invert opacity-80"
                            />
                        </div>

                        {/* Social Media Links */}
                        <div className="mt-6">
                            <div className="flex gap-3">
                                <a href="https://www.facebook.com/AGSuiteTech" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Facebook">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a href="https://www.instagram.com/agsuitetech/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-800 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Instagram">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                <a href="https://x.com/agsuite" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-800 hover:bg-black rounded-lg flex items-center justify-center transition-colors" aria-label="Twitter">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                                <a href="https://www.linkedin.com/company/agsuitetech/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-slate-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors" aria-label="LinkedIn">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* ISO Certification Badge */}
                        <div className="mt-6">
                            <div className="inline-block bg-white rounded-lg p-1.5 shadow-md">
                                <Image
                                    src="/images/iso-27001-certified.webp"
                                    alt="ISO 27001:2022 (ISMS) Certified - MSCB-154 TNV"
                                    width={180}
                                    height={90}
                                    className="h-14 w-auto object-contain"
                                />
                            </div>
                        </div>
                    </div>

                    {/* NetSuite Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-blue-400">NetSuite Services</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link prefetch={false} href="/netsuite-erp-and-crm-implementation" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Implementation
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite-customization" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Customization
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite-integration" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Integration
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite-managed-support" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Managed Support
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/training-services" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Training & Consulting
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-blue-400">Company</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link prefetch={false} href="/netsuite" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/about-us" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/zoho" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Zoho Solutions
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/careers" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/blogs" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Industries */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-blue-400">Industries</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link prefetch={false} href="/netsuite/software-and-technology" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Software & Technology
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/it-and-professional-services" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    IT & Professional Services
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/wholesale-distribution" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Wholesale Distribution
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/retail-and-e-commerce" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Retail & E-Commerce
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/manufacturing" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Manufacturing
                                </Link>
                            </li>
                            <li>
                                <Link prefetch={false} href="/netsuite/advertising-and-digital-marketing-agencies" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Advertising & Marketing
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm text-center md:text-left" suppressHydrationWarning>
                            Copyright © {new Date().getFullYear()} AGSuite Technologies Pvt. Ltd. All rights reserved.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                            <Link prefetch={false} href="/privacy-policy" className="hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <span className="hidden md:inline">|</span>
                            <Link prefetch={false} href="/terms-conditions" className="hover:text-white transition-colors">
                                Terms & Conditions
                            </Link>
                            <span className="hidden md:inline">|</span>
                            <Link prefetch={false} href="/cookie-policy" className="hover:text-white transition-colors">
                                Cookie Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}




