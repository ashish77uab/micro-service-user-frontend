
import { Star, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import CustomModalDialog from "../../common/CustomModalDialog/CustomModalDialog";
import CustomButton from "../../common/CustomButton/CustomButton";

const ContestEntry = ({ username, score, maxScore, result }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-teal-600 text-sm font-bold uppercase">
          {username.charAt(0)}
        </span>
      </div>
      <div className="min-w-0">
        <p className="font-medium text-gray-900 text-sm">@{username}</p>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(3)].map((_, i) => (
            <Star
              key={i}
              fill="#35C5CD"
              color="#35C5CD"
              className="w-3 h-3"
            />
          ))}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-3 flex-shrink-0">
      <p className="text-sm text-gray-600 font-medium">
        {score} of {maxScore}
      </p>
      <span
        className={`text-xs font-semibold px-3 py-1 rounded ${
          result === "WIN"
            ? "bg-teal-100 text-teal-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {result}
      </span>
    </div>
  </div>
);

const TwoWayToWinModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  const modalBodyContent = (
    <div className="px-2 pb-2">
      {/* Contest Entries */}
      <div className="space-y-2 mb-6">
        <ContestEntry
          username="closedecalpony"
          score="4"
          maxScore="4"
          result="WIN"
        />
        <ContestEntry
          username="closedecalpony"
          score="4"
          maxScore="4"
          result="LOSS"
        />
        <ContestEntry
          username="closedecalpony"
          score="4"
          maxScore="4"
          result="LOSS"
        />
      </div>

      {/* Beat your group section */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-to-white-900 mb-2 text-base">
          {t("payNowPopup.beatYourGrouptowin")}
        </h3>
        <p className="text-sm text-gray-to-white-600 leading-relaxed">
          {t("payNowPopup.LineupsArePlaced")} {t("payNowPopup.firstPlaceDec")} {t("payNowPopup.isAdjusted")}
        </p>
      </div>

      {/* OR Divider */}
      <div className="flex items-center my-6">
        <div className="flex-grow h-px bg-gray-300"></div>
        <span className="text-gray-500 text-sm font-medium px-4">
          {t("payNowPopup.or")}
        </span>
        <div className="flex-grow h-px bg-gray-300"></div>
      </div>

      {/* Perfect Lineup Visual */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <div className="flex-shrink-0">
          <img
            src="/assets/images/png/moneyBag.png"
            alt="money-bag"
            className="w-16 h-16 object-contain"
          />
        </div>
        <div className="flex-shrink-0">
          <img 
            src="/assets/images/png/set-blue-right-arrows.png" 
            alt="arrow"
            className="w-12 h-12 object-contain"
          />
        </div>
        <div className="w-20 h-20 bg-gray-100 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
          <Users className="text-gray-600 mb-1" size={24} />
          <div className="text-sm text-gray-900 font-medium">4 of 4</div>
        </div>
      </div>

      {/* Pick a perfect lineup section */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-to-white-900 mb-2 text-base">
          {t("payNowPopup.PickAperfect")}
        </h3>
        <p className="text-sm text-gray-to-white-600 leading-relaxed">
          {t("payNowPopup.perfectLineups")}
        </p>
      </div>

      {/* Play Now Button */}
      <CustomButton
        onClick={onClose}
        className="w-full !bg-[#35C5CD] hover:!bg-[#2eb4bc] !text-white !rounded-lg !py-3 !px-4 !font-semibold transition-colors text-base"
      >
        {t("buttonText.playNow")}
      </CustomButton>
    </div>
  );

  return (
    <CustomModalDialog 
      isOpen={isOpen} 
      onOpenChange={onClose}
      modalBodyContent={modalBodyContent}
      hideCloseButton={true}
      classModalBase="!max-w-md !bg-card !bordder !border-none !rounded-lg  !px-6 !py-6"
      classModalBackdrop="!bg-black/60"
      classModalBody="!overflow-visible !pt-0"
      classModalBodyWrapper="!overflow-visible"
      preventCloseOnOutsideClick={false}
      placement="center"
    />
  );
};

export default TwoWayToWinModal;