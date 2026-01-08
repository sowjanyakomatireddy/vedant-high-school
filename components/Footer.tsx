import React from 'react';
import { Icons } from '../constants';

const Footer: React.FC<{ onNavigate: (p: any) => void }> = () => {
  const SCHOOL_MAP_LINK = "https://www.google.com/maps/dir//Vedant+High+School,+Srinivas+Nagar+Colony,+Nalgonda,+Telangana+508001/";

  const socialLinks = [
    { icon: <Icons.Facebook />, label: 'Facebook', href: '#', hoverColor: 'hover:text-brandYellow' },
    { icon: <Icons.Instagram />, label: 'Instagram', href: '#', hoverColor: 'hover:text-brandOrange' },
    { icon: <Icons.YouTube />, label: 'YouTube', href: '#', hoverColor: 'hover:text-brandRed' }
  ];

  return (
    <footer className="bg-primary text-white py-16 border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Contact Information Group */}
        <div className="space-y-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {/* Address */}
            <a 
              href={SCHOOL_MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 group hover:opacity-80 transition-all"
            >
              <div className="text-brandYellow group-hover:scale-125 transition-transform duration-300">
                <Icons.MapPin />
              </div>
              <p className="text-sm font-medium tracking-wide leading-relaxed">
                Block A, Srinivas Nagar Colony,<br />Nalgonda, Telangana 508001
              </p>
            </a>

            {/* Phone */}
            <a 
              href="tel:+919052599399"
              className="flex flex-col items-center gap-3 group hover:opacity-80 transition-all"
            >
              <div className="text-brandRed group-hover:scale-125 transition-transform duration-300">
                <Icons.Phone />
              </div>
              <p className="text-sm font-medium tracking-wide">
                +91 90525 99399
              </p>
            </a>

            {/* Email */}
            <a 
              href="mailto:office@vedanthigh.edu"
              className="flex flex-col items-center gap-3 group hover:opacity-80 transition-all"
            >
              <div className="text-brandOrange group-hover:scale-125 transition-transform duration-300">
                <Icons.Mail />
              </div>
              <p className="text-sm font-medium tracking-wide">
                office@vedanthigh.edu
              </p>
            </a>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center gap-8 mb-12">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className={`p-3 rounded-full bg-white/5 border border-white/10 transition-all duration-300 transform hover:-translate-y-1 hover:bg-white/10 ${social.hoverColor}`}
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Branding & Copyright (Increased Size) */}
        <div className="pt-8 border-t border-white/5 space-y-8">
          <div className="flex items-center justify-center gap-6 md:gap-10 opacity-95">
            <div className="h-16 w-16 md:h-28 md:w-28 bg-white p-1 rounded-3xl shadow-lg transform hover:scale-110 transition-transform">
              <img 
                src="https://res.cloudinary.com/dkivpkaaj/image/upload/v1767434125/WhatsApp_Image_2026-01-03_at_14.13.46_vxghhe.jpg" 
                alt="Vedant Crest" 
                className="w-full h-full object-contain"
              />
            </div>
            <img 
              src="https://res.cloudinary.com/dkivpkaaj/image/upload/v1767875079/Screenshot_2026-01-08_at_5.43.29_PM_tj4tzd.png" 
              alt="Vedant High School Name" 
              className="h-16 md:h-28 w-auto object-contain brightness-110 contrast-110"
            />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            © {new Date().getFullYear()} Vedant High School. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;