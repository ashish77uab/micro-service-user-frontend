import { useState } from "react";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import GetStartedPopup from "./GetStartedPopup";
import { useSelector } from "react-redux";
import LearnMoreToInvite from "./LearnMoreToInvite";
import CopyToClipboard from "react-copy-to-clipboard";
const { VITE_APP_FRNTEND_URL } = import.meta.env;
export const PromotionCard = ({ promotion }) => {
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { referCode } = useSelector((state) => state.auth);
  const referralLink = `${VITE_APP_FRNTEND_URL}?type=signup&referralCode=${
    referCode || ""
  }`;

  // const handleCopyCode = async () => {
  //   try {
  //     if (navigator?.clipboard?.writeText) {
  //       await navigator.clipboard.writeText(referralLink);
  //     } else {
  //       const textArea = document.createElement('textarea');
  //       textArea.value = referralLink;
  //       document.body.appendChild(textArea);
  //       textArea.select();
  //       document.execCommand('copy');
  //       document.body.removeChild(textArea);
  //     }
  //     setCopied(true);
  //     setTimeout(() => setCopied(false), 2000);
  //   } catch (err) {
  //     console.error('Copy failed:', err);
  //   }
  // };
  return (
    <div className="bg-gray-100 rounded-3xl p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="text-6xl font-bold text-[#35C5CD] mb-1 text-center">
        ${promotion.bonus}
      </div>

      <div className="text-2xl font-bold text-gray-900 mb-6 text-center">
        ON US
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3 text-left">
        {promotion.title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed mb-4 text-left">
        {promotion.description}
      </p>

      <div className="mb-6 text-left">
        <span className="text-sm text-gray-600">Use Code </span>
        <span className="text-sm text-gray-600">{promotion.code}</span>
      </div>

      <div className="mt-auto flex gap-3 w-full">
        <CustomButton
          onClick={() => setIsModalOpen(true)}
          className="flex-1 !h-4 bg-[#35C5CD] hover:bg-[#2eb4bc] text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200"
        >
          Learn More
        </CustomButton>
        <CopyToClipboard
          text={referralLink}
          onCopy={() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          <CustomButton
            // onClick={handleCopyCode}
            className="flex-1 bg-white !h-4 hover:bg-gray-50 text-gray-800 font-semibold py-3 px-6 rounded-full border-2 border-gray-300 transition-all duration-200 flex items-center justify-center gap-2"
          >
            {copied ? <>Copied!</> : <>Copy Link</>}
          </CustomButton>
        </CopyToClipboard>
      </div>

      {/* <GetStartedPopup isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}  /> */}
      <LearnMoreToInvite
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        promotion={promotion}
      />
    </div>
  );
};
