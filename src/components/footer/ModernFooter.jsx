import React, { memo, useEffect } from "react";
import { Facebook, Send, Instagram, Twitter } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchCMSPages } from "../../redux/thunk/general.thunk";


const FooterLogo = memo(({ siteDetails, navigate }) => {
  if (!siteDetails?.logo) {
    return (
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
        <span className="text-2xl font-bold text-teal-600">Stream DFS</span>
      </div>
    );
  }

  return (
    <img
      className="h-16 w-auto cursor-pointer"
      src={siteDetails.logo}
      alt="brand"
      decoding="async"
      onClick={() => navigate("/")}
    />
  );
});

FooterLogo.displayName = "FooterLogo";

const PaymentMethods = memo(() => (
  <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-md px-3 py-2">
    {/* <div className="flex items-center justify-center">
      <svg viewBox="0 0 48 16" className="h-6 w-auto" aria-label="Visa">
        <path fill="#1A1F71" d="M10.5 6.74L9.28 12.5H7.43l1.22-5.76h1.85zm8.94 3.72l1.03-2.84.06 2.84h-1.09zm2.19 2.04h1.81l-1.58-5.76h-1.68c-.37 0-.69.22-.83.55l-2.92 5.21h2.06l.41-1.13h2.52l.21 1.13zm-4.21-1.89c.01-1.52-2.11-1.6-2.09-2.28 0-.21.2-.43.63-.48.21-.03.8-.05 1.47.26l.26-1.22c-.36-.13-.82-.26-1.4-.26-1.94 0-3.3 1.03-3.31 2.51-.01 1.09.98 1.71 1.72 2.07.76.37 1.02.62 1.02.95 0 .51-.62.74-1.19.75-1 .02-1.58-.27-2.04-.48l-.36 1.68c.46.21 1.32.4 2.21.41 2.06 0 3.41-1.02 3.42-2.59l.16-1.81zm-9.21-3.87L5.17 12.5H3.09L1.16 8.05c-.09-.37-.18-.51-.46-.66-.46-.25-1.23-.5-1.91-.64l.05-.21h3.29c.42 0 .8.28.89.76l.82 4.32 2.01-5.08h2.06l.01.2z"/>
      </svg>
    </div>
     */}
    <div className="flex items-center justify-center">
      <svg viewBox="0 0 32 20" className="h-6 w-auto" aria-label="Mastercard">
        <circle cx="10" cy="10" r="7" fill="#EB001B" />
        <circle cx="22" cy="10" r="7" fill="#F79E1B" />
        <path d="M16 5.6c-1.3 1.2-2.1 2.9-2.1 4.8s.8 3.6 2.1 4.8c1.3-1.2 2.1-2.9 2.1-4.8s-.8-3.6-2.1-4.8z" fill="#FF5F00" />
      </svg>
    </div>

    {/* <div className="bg-[#3D95CE] rounded px-3 py-1 flex items-center justify-center">
      <span className="text-white text-sm font-bold tracking-tight">venmo</span>
    </div> */}
  </div>
));

PaymentMethods.displayName = "PaymentMethods";

const SocialLinks = memo(() => {
  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Send, href: "https://telegram.org", label: "Telegram" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <div className="flex bg-na items-center gap-2">
      {socialLinks.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-cyan-400 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors"
            aria-label={link.label}
          >
            <IconComponent className="w-4 h-4 text-gray-900" strokeWidth={2.5} />
          </a>
        );
      })}
    </div>
  );
});

SocialLinks.displayName = "SocialLinks";

const NewFooter = () => {
  const navigate = useNavigate();
  const { siteDetails, cmsPages, cmsPagesLoading } = useSelector((state) => state.general);



  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCMSPages());
  }, [dispatch])

  return (
    <footer className="w-full pt-6  bg-background min-h-[255px]">
      <div className="p-2 md:py-5.25 md:px-12 2xl:px-[15em] lg:px-20 w-full  max-sm:grid-cols-1 gap-4.5 max-lg:mt-0  ">

        <div className="py-5 flex  px-4 lg:px-0  items-center justify-between gap-4 border-b border-border">
          <div className="flex-shrink-0">
            <FooterLogo siteDetails={siteDetails} navigate={navigate} />
          </div>

          <div className="flex-shrink-0">
            <PaymentMethods />
          </div>
        </div>

        <div className="py-5 flex flex-col lg:flex-row items-center justify-between gap-4">

          <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm">


            {cmsPages?.length > 0 && cmsPages?.map((page) => <NavLink key={page?.id} to={`/page/${page?.slug}/${page?.id}`} className="text-gray-to-white-600 hover:text-cyan-500 transition-colors font-medium whitespace-nowrap">
              {page?.title?.EN}
            </NavLink>)}
          </nav>

          <div className="flex-shrink-0">
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(NewFooter);