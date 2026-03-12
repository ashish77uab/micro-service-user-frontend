import React from "react";
import logo from "../../assets/icons/components/logo.png";
import FaceboookIcon from "../../assets/icons/components/FacebookIcon";
import TwitterIcon from "../../assets/icons/components/TwitterIcon";
import InstaIcon from "../../assets/icons/components/InstaIcon";
import XIcon from "../../assets/icons/components/XIcon";
import YourLogoIcon from "../../assets/icons/components/YourLogoIcon";
import EighteenPlusLogoIcon from "../../assets/icons/components/EighteenPlusLogoIcon";
import FooterDivider from "./FooterDivider";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const CommunityLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: <FaceboookIcon /> },
  { label: "Twitter", href: "https://twitter.com", icon: <TwitterIcon /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstaIcon /> },
  { label: "Discord", href: "https://discord.com", icon: <XIcon /> },
];

const footerTextStyles = {
  head: "text-base text-TextColor font-normal ",
  para: "text-base leading-tight text-FooterText font-normal text-center md:text-left ",
};

const Footer = () => {
  const { siteDetails } = useSelector((state) => state.general);
  const navigate = useNavigate();
    const { t } = useTranslation();
  
  return (
    <div className="w-full overflow-x-hidden mt-22.75 max-sm:mt-0">
      <div className="w-full bg-FooterBg text-lightGray-1000 rounded-xl overflow-hidden p-4.5 flex flex-col items-center justify-center gap-11.25 max-sm:gap-5 mx-auto max-sm:mt-5">
        {/* Top Row */}
        <div className="w-full bg-FooterHeadBg rounded-2xl p-6 flex flex-col md:flex-row justify-center md:justify-between items-center">
          {/* Links */}
          <div className="flex justify-center md:justify-start items-center h-12 gap-4 mb-4 md:mb-0">
            <h4 className={footerTextStyles.head}>{t("footer.howInwork")}</h4>
            <FooterDivider className="bg-darkGray-900 opacity-100" />
            <h4 className={footerTextStyles.head}>{t("footer.leaderboard")}</h4>
          </div>

          {/* Social */}
          <div className="flex justify-center items-center gap-5.5">
            <h4 className={footerTextStyles.head}>{t("footer.socialMedia")}</h4>
            <div className="grid grid-cols-4 gap-1.5 h-8">
              {CommunityLinks?.map((link, index) => (
                <div key={index} className="overflow-hidden">
                  {link?.icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="w-full flex flex-col md:flex-row justify-center md:justify-between items-start">
          {/* License Info */}
          <div className="w-full md:w-1/3 flex flex-col justify-center items-center md:items-start gap-2.5 mb-7 md:mb-0 px-2 max-sm:p-0">
            <h4 className={`${footerTextStyles.head} max-sm:text-sm`}>
            {t("footer.licenseInformation")}
            </h4>
            <p className={`${footerTextStyles.para} max-sm:text-sm`}>
            {t("footer.ExperienceThrillDec")}
            {t("footer.youLoveTimelessDec")}
            {t("footer.gamesWereGotDec")}
            </p>
          </div>

          {/* Customer Service + Logos */}
          <div className="w-full md:w-1/2 lg:w-1/2 flex flex-col sm:flex-row justify-center items-center">
            {/* Customer Service */}
            <div className="w-full flex flex-col justify-center items-center md:items-start gap-2.5 max-sm:gap-2 mb-4 max-sm:mb-5">
              <h4 className={footerTextStyles.head}> {t("footer.customerService")}</h4>
              <p className={`${footerTextStyles.para} text-sm`}>
              {t("footer.customerService")}
                <br />  {t("footer.support@XYZ.com")}
              </p>
            </div>

            {/* Logo and Note */}
            <div className="w-full flex flex-col justify-start items-start max-sm:items-center max-sm:justify-center gap-2.5 max-w-[15.625rem] ml-auto max-sm:ml-0">
              {/* */}
              {siteDetails && siteDetails.logo ? (
                <img
                  className={` ${
                    siteDetails?.logo
                      ? "w-[3.5rem] h-[3.5rem]"
                      : "w-[12.313rem] h-auto"
                  } max-md:w-[6.813rem] max-md:h-6.25  cursor-pointer`}
                    src={siteDetails?.logo ?? logo}
                  alt="brand"
                  onClick={() => navigate("/")}
                />
              ) : (
                <YourLogoIcon />
              )}

              <div className="flex justify-start items-center gap-2 text-center">
                <EighteenPlusLogoIcon />
                <p className={`${footerTextStyles.para} text-xs max-sm:mt-4`}>
                {t("footer.gambling")}
                  <br /> {t("footer.pleasePlayResponsibly")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
