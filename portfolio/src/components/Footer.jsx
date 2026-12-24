import React from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, NAV_LINKS, META } from '../data/constants';

const Footer = () => {
  return (
    <footer className="border-t border-border mt-12">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-12 pb-24 flex flex-col gap-8">
        <div className="flex items-center justify-between gap-6 flex-wrap max-md:flex-col max-md:items-start">
          <div className="font-display text-[0.98rem] font-semibold tracking-[-0.025em]">
            Rajat <span className="text-fg2 font-normal">Malik</span>
          </div>

          <div className="flex gap-6 text-[0.82rem] text-fg2 flex-wrap">
            {NAV_LINKS.map((item) => (
              <Link key={item.id} to={item.path} className="hover:text-fg transition-colors">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-5 text-[0.82rem] text-fg2 flex-wrap">
            {SOCIAL_LINKS.filter((l) => l.id !== 'email').map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-fg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-borderSubtle text-[0.78rem] text-fg2 flex items-center justify-between gap-3 flex-wrap">
          <span>© {new Date().getFullYear()} {META.name}</span>
          <span>{META.location}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
