import React from "react";
import { Mail, QrCode } from "lucide-react";
import { useSelector } from "react-redux";
import CustomModalDialog from "../../../components/common/CustomModalDialog/CustomModalDialog";
import CustomButton from "../../../components/common/CustomButton/CustomButton";

const { VITE_APP_FRNTEND_URL } = import.meta.env;

export default function LearnMoreToInvite({
  isModalOpen,
  setIsModalOpen,
  promotion,
}) {
  const { userData, referCode } = useSelector((state) => state.auth);

  const referralLink = `${VITE_APP_FRNTEND_URL}?type=signup&referralCode=${
    referCode || ""
  }`;

  const modalBodyContent = (
    <div className="bg-card rounded-3xl p-4 flex flex-col  transition-shadow duration-300">
      <div className="text-6xl font-bold text-[#35C5CD] mb-1 text-center">
        $ {promotion?.bonus}
      </div>

      <div className="text-2xl font-bold text-gray-to-white-900 mb-2 text-center">
        ON US
      </div>

      <h3 className="text-xl font-bold text-gray-to-white-900 mb-2 text-left">
        {promotion.title}
      </h3>

      <div className="mb-2 text-left">
        <span className="text-sm text-gray-to-white-600">Use Code </span>
        <span className="text-sm text-gray-to-white-600">{promotion.code}</span>
      </div>

      <p className="text-gray-to-white-600 text-sm leading-relaxed mb-4 text-left">
        For every friend that signs up and deposits, we'll give you $
        {promotion?.bonus} in bonus funds instantly! Use the options below to
        send your code to others.
      </p>

      <div className="mt-auto flex gap-3 w-full">
        <CustomButton
          onClick={() => {
            const name = userData?.firstName || "";
            const subject = encodeURIComponent("Your friend invited you!");

            const signupLink = referralLink;

            const emailBody = `
Hi there!

Your friend ${name} has invited you to join our platform.
Click the link below to sign up:
${signupLink}

Thanks!
`;

            const body = encodeURIComponent(emailBody.trim());

            window.open(`mailto:?subject=${subject}&body=${body}`, "_blank");
            setIsModalOpen(false);
          }}
          className="flex-1 !h-4 bg-[#35C5CD] hover:bg-[#2eb4bc] text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200"
        >
          Eamil a friend
        </CustomButton>
      </div>
    </div>
  );
  return (
    <>
      <CustomModalDialog
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        modalBodyContent={modalBodyContent}
        hideCloseButton={false}
        classModalBase="!max-w-md !rounded-2xl !border-none "
        classModalBackdrop="!bg-black/50"
        classModalHeader="!mb-6"
        classModalHeaderTitle="!text-gray-900 !text-2xl max-md:!text-xl !font-bold !text-left"
        classModalBody="!overflow-visible"
        classModalBodyWrapper="!overflow-visible"
        classCloseBtn="!text-gray-400  !rounded-full"
        classCloseIcon="!w-3 !h-3"
        preventCloseOnOutsideClick={false}
        placement="center"
      />
    </>
  );
}
