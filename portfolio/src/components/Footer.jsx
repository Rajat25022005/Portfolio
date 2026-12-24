import React from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, NAV_LINKS, META } from '../data/constants';

const Footer = () => {
  return (
    <footer className="pt-[3rem] pb-[5.5rem] px-[2.5rem] grid grid-cols-[1fr_auto_1fr] items-center gap-[2rem] max-md:grid-cols-1 max-md:text-center max-md:px-[1.2rem]">
      <div className="font-display text-[0.95rem] font-bold">
        Rajat <em className="italic font-[Georgia,serif] font-normal">Malik</em>
      </div>

      <div className="flex gap-[1.8rem] text-[0.74rem] tracking-[0.09em] uppercase opacity-70 justify-center flex-wrap">
        {NAV_LINKS.map((item) => (
          <Link key={item.id} to={item.path} className="hover:opacity-100 transition-opacity">
            {item.label}
          </Link>
        ))}
      </div>

      <div className="flex gap-[1.4rem] justify-end text-[0.74rem] tracking-[0.09em] uppercase opacity-70 max-md:justify-center flex-wrap">
        {SOCIAL_LINKS.filter((l) => l.id !== 'email').map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-100 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="col-span-full border-t border-border pt-[1.4rem] text-[0.74rem] opacity-50 flex justify-between max-md:flex-col max-md:gap-[0.4rem] max-md:text-center">
        <span>© {new Date().getFullYear()} {META.name}</span>
        <span>{META.location}</span>
      </div>
    </footer>
  );
};

export default Footer;
