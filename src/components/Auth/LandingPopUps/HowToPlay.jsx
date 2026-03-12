

import CustomModalDialog from "../../common/CustomModalDialog/CustomModalDialog";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useTranslation } from "react-i18next";

const HowToPlayModal = ({ isOpen, onClose, handleContinue }) => {
  const { t } = useTranslation();

  const modalBodyContent = (
    <div className="px-2 pb-2 pt-0">
      <p className="text-sm text-gray-500 text-center mb-6">
        {t("howToPlayPopup.welcomeToStreamDFS")}
      </p>

      <div className="space-y-3 mb-6">
        {/* Step 1 - Choose Players */}
        <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-center items-center gap-1 flex-shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
              <img 
                src="/assets/images/png/userPic.png" 
                alt="Player" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
              <img 
                src="/assets/images/png/userPic.png" 
                alt="Player" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-10 h-10 bg-[#35C5CD] rounded-full flex items-center justify-center text-white text-lg font-bold cursor-pointer hover:bg-[#2eb4bc] transition-colors">
              +
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 font-medium">
              {t("howToPlayPopup.ChoosePlayers")}
            </p>
          </div>
        </div>
        
        {/* Step 2 - Pick MORE or LESS */}
        <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#35C5CD]">
                <path d="M8 12L3 6h10l-5 6z" fill="currentColor"/>
              </svg>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
              <img 
                src="/assets/images/png/userPic.png" 
                alt="Player" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-red-500">
                <path d="M8 12L3 6h10l-5 6z" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 font-medium">
              {t("howToPlayPopup.pickMOREOrLESS")}
            </p>
          </div>
        </div>
      </div>
      
      {/* Continue Button */}
      <CustomButton
        onClick={handleContinue}
        className="w-full bg-[#35C5CD] hover:bg-[#2eb4bc] text-white rounded-lg py-3 px-4 font-semibold transition-colors text-base"
      >
        {t("buttonText.continue")}
      </CustomButton>
    </div>
  );

  return (
    <CustomModalDialog 
      isOpen={isOpen} 
      onOpenChange={onClose}
      modalHeaderTitle={t("buttonText.howToPlay")}
      modalBodyContent={modalBodyContent}
      hideCloseButton={false}
      classModalBase="!max-w-[440px] !rounded-lg  !border !border-none !px-6 !py-5"
      classModalBackdrop="!bg-black/60"
      classModalHeader="!mb-2 !pb-0"
      classModalHeaderTitle="!text-gray-to-white-900 !text-lg !font-semibold"
      classModalBody="!overflow-visible !pt-0"
      classModalBodyWrapper="!overflow-visible"
      classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
      classCloseIcon="!w-3 !h-3 !text-gray-400"
      preventCloseOnOutsideClick={false}
      placement="center"
    />
  );
};

export default HowToPlayModal;