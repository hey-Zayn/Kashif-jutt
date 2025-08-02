import React from "react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Business Energy", href: "#" },
      { name: "Business Gas", href: "#" },
      { name: "Business Electricity", href: "#" },
      { name: "Broadband & TV", href: "#" },
      { name: "Business Loans", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Accessibility", href: "#" },
    ],
  },
];

const socialLinks = [
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M22 5.924c-.793.352-1.645.59-2.54.698a4.48 4.48 0 0 0 1.963-2.47 8.93 8.93 0 0 1-2.828 1.082A4.48 4.48 0 0 0 11.07 9.03a12.72 12.72 0 0 1-9.23-4.68s-1.5 2.67 1.89 4.13a4.44 4.44 0 0 1-2.03-.56c0 2.13 1.51 3.9 3.72 4.32a4.5 4.5 0 0 1-2.02.08c.57 1.78 2.23 3.08 4.2 3.12A9.01 9.01 0 0 1 2 19.07c6.29 3.98 13.77.5 15.24-6.13.29-.98.44-2.01.44-3.07 0-.13 0-.26-.01-.39A6.6 6.6 0 0 0 22 5.924Z"
          className="transition-colors duration-200 fill-orange-500 group-hover:fill-white"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"
          className="transition-colors duration-200 fill-orange-500 group-hover:fill-white"
        />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"
          className="transition-colors duration-200 fill-orange-500 group-hover:fill-white"
        />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="bg-white text-[#222] border-t border-[#f2f2f2] font-sans mt-auto">
      <div className="max-w-[1200px] mx-auto px-5 pt-10 pb-5 flex flex-wrap justify-between items-start gap-y-8">
        {/* Logo and tagline */}
        <div className="flex-1 min-w-[220px] mb-4">
          <div className="font-bold text-[28px] text-orange-500 tracking-wide mb-2">
            CompanyName
          </div>
          <div className="text-[#666] text-[15px] leading-relaxed">
            Empowering your business with the best energy, broadband, and financial solutions.
          </div>
          <div className="mt-5 flex gap-4">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="group inline-flex items-center justify-center w-[38px] h-[38px] rounded-full bg-orange-50 border border-orange-500 transition-colors duration-200 hover:bg-orange-500"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="flex items-center">
                  {item.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
        {/* Footer links */}
        <div className="flex-3 min-w-[220px] flex flex-wrap gap-8 justify-end">
          {footerLinks.map((section) => (
            <div key={section.title} className="min-w-[140px]">
              <div className="font-semibold text-[16px] text-orange-500 mb-3 tracking-wide">
                {section.title}
              </div>
              <ul className="list-none p-0 m-0">
                {section.links.map((link) => (
                  <li key={link.name} className="mb-2">
                    <a
                      href={link.href}
                      className="text-[#222] no-underline text-[15px] transition-colors duration-200 hover:text-orange-500"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom bar */}
      <div className="border-t border-[#f2f2f2] mt-6 py-4 px-5 text-center text-[14px] text-[#888] bg-white">
        &copy; {new Date().getFullYear()} CompanyName. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
