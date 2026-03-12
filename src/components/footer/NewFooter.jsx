    
import React, { memo } from "react";
import { Facebook, Twitter, Instagram, MessageCircle } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import logo from "../../assets/icons/components/logo.webp";
import YourLogoIcon from "../../assets/icons/components/YourLogoIcon";

const CommunityLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Discord", href: "https://discord.com", icon: MessageCircle },
];

// Memoized Logo Component
const FooterLogo = memo(({ siteDetails, navigate }) => {
  if (!siteDetails?.logo) {
    return <YourLogoIcon />;
  }
  
  return (
    <img
      className="w-14 h-14 max-md:w-12 max-md:h-12 cursor-pointer"
      src={siteDetails.logo}
      alt="brand"
      loading="lazy"
      decoding="async"
      width="56"
      height="56"
      onClick={() => navigate("/")}
    />
  );
});

FooterLogo.displayName = "FooterLogo";

// Memoized Social Links
const SocialLinks = memo(() => (
  <div className="flex gap-3">
    {CommunityLinks.map((link) => {
      const IconComponent = link.icon;
      return (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors group"
          aria-label={link.label}
        >
          <IconComponent className="w-4 h-4 text-gray-600 group-hover:text-white" />
        </a>
      );
    })}
  </div>
));

SocialLinks.displayName = "SocialLinks";

// Memoized Payment Methods
const PaymentMethods = memo(() => (
  <div className="flex flex-col sm:flex-row items-center gap-4">
    <span className="text-sm text-gray-700 font-medium">Payment Methods</span>
    <div className="flex items-center gap-3">
      {/* Visa */}
      <div className="bg-white border border-gray-200 rounded px-3 py-2 flex items-center justify-center h-9 min-w-14 shadow-sm">
        <svg viewBox="0 0 48 16" className="h-4 w-auto" aria-label="Visa">
          <path fill="#1A1F71" d="M10.5 6.74L9.28 12.5H7.43l1.22-5.76h1.85zm8.94 3.72l1.03-2.84.06 2.84h-1.09zm2.19 2.04h1.81l-1.58-5.76h-1.68c-.37 0-.69.22-.83.55l-2.92 5.21h2.06l.41-1.13h2.52l.21 1.13zm-4.21-1.89c.01-1.52-2.11-1.6-2.09-2.28 0-.21.2-.43.63-.48.21-.03.8-.05 1.47.26l.26-1.22c-.36-.13-.82-.26-1.4-.26-1.94 0-3.3 1.03-3.31 2.51-.01 1.09.98 1.71 1.72 2.07.76.37 1.02.62 1.02.95 0 .51-.62.74-1.19.75-1 .02-1.58-.27-2.04-.48l-.36 1.68c.46.21 1.32.4 2.21.41 2.06 0 3.41-1.02 3.42-2.59l.16-1.81zm-9.21-3.87L5.17 12.5H3.09L1.16 8.05c-.09-.37-.18-.51-.46-.66-.46-.25-1.23-.5-1.91-.64l.05-.21h3.29c.42 0 .8.28.89.76l.82 4.32 2.01-5.08h2.06l.01.2z"/>
        </svg>
      </div>
      
      {/* Mastercard */}
      <div className="bg-white border border-gray-200 rounded px-3 py-2 flex items-center justify-center h-9 min-w-14 shadow-sm">
        <svg viewBox="0 0 32 20" className="h-4 w-auto" aria-label="Mastercard">
          <circle cx="10" cy="10" r="7" fill="#EB001B"/>
          <circle cx="22" cy="10" r="7" fill="#F79E1B"/>
          <path d="M16 5.6c-1.3 1.2-2.1 2.9-2.1 4.8s.8 3.6 2.1 4.8c1.3-1.2 2.1-2.9 2.1-4.8s-.8-3.6-2.1-4.8z" fill="#FF5F00"/>
        </svg>
      </div>
      
      {/* Venmo */}
      <div className="bg-[#3D95CE] rounded px-3 py-2 flex items-center justify-center h-9 min-w-14 shadow-sm">
        <span className="text-white text-xs font-bold tracking-tight">venmo</span>
      </div>
    </div>
  </div>
));

PaymentMethods.displayName = "PaymentMethods";

const NewFooter = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const { siteDetails } = useSelector((state) => state.general);

  return (
    <footer className="w-full md:rounded-xl mt-4 md:mt-0 bg-white text-gray-800 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* About Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <FooterLogo siteDetails={siteDetails} navigate={navigate} />
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              Experience the thrill of fantasy sports like never before! Whether you love timeless classics or exciting new games, we have something for everyone.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">18+</span>
              </div>
              <p className="text-xs text-gray-500">
                Gambling can be addictive. Please play responsibly.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-semibold text-base mb-2">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <a href="/how-it-works" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                How it Works
              </a>
              <a href="/contact" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                Contact Us
              </a>
            </div>
          </nav>

          {/* Legal */}
          <nav className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-semibold text-base mb-2">Legal</h4>
            <div className="flex flex-col gap-3">
              <a href="/privacy-policy" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                Terms of Service
              </a>
              <a href="/responsible-gaming" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                Responsible Gaming
              </a>
              <a href="/license" className="text-sm text-gray-600 hover:text-cyan-500 transition-colors">
                License Information
              </a>
            </div>
          </nav>

          {/* Customer Service & Social */}
          <div className="flex flex-col gap-4">
            <h4 className="text-gray-900 font-semibold text-base mb-2">Customer Service</h4>
            <div className="flex flex-col gap-2 mb-4">
              <p className="text-sm text-gray-600">Need help? We are here for you.</p>
              <a href="mailto:support@xyz.com" className="text-sm text-cyan-500 font-medium hover:text-cyan-600">
                support@XYZ.com
              </a>
            </div>
            
            {/* Social Media */}
            <div className="flex flex-col gap-3">
              <h4 className="text-gray-900 font-semibold text-base">Follow Us</h4>
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 mb-8" />

        {/* Payment Methods & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <PaymentMethods />
          
          {/* Copyright */}
          <div className="text-xs text-gray-500 text-center md:text-right">
            © {currentYear} Your Company. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(NewFooter);