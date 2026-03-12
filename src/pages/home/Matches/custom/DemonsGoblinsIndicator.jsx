import CustomButton from "../../../../components/common/CustomButton/CustomButton";
import CustomModalDialog from "../../../../components/common/CustomModalDialog/CustomModalDialog";
const PlayerOddValueMore = "/assets/images/svg/PlayerOddValueMore.svg";
const PlayerOddValueLess = "/assets/images/svg/PlayerOddValueLess.svg";

export const DemonsGoblinsIndicator = ({
  showIndicator,
  isModalOpen,
  setIsModalOpen,
}) => {
  const modalContent = (
    <div className="space-y-2">
      <p className="text-gray-to-white-700 text-base leading-relaxed">
        Lineups containing a Demon or Goblin may pay out differently than
        standard lineups. You can pick MORE on these projections.
      </p>

      <div className="space-y-4">
        {/* Demons Section */}
        <div className="flex gap-4 justify-center items-center">
          <div className="flex-shrink-0">
            <img
              src={PlayerOddValueLess}
              alt="Goblin emoji"
              width={70}
              height={70}
            />
          </div>
          <div>
            <h6 className="text-gray-to-white-900 font-semibold text-lg mb-1">Demons</h6>
            <p className="text-gray-to-white-600 text-sm leading-relaxed">
              are a little wild. They're harder to win, but the lineup qualifies
              for higher payouts.
            </p>
          </div>
        </div>

        {/* Goblins Section */}
        <div className="flex gap-4 justify-center items-center">
          <div className="flex-shrink-0">
            <img
              src={PlayerOddValueMore}
              alt="Demon emoji"
              width={70}
              height={70}
            />
          </div>
          <div>
            <h6 className="text-gray-to-white-900 font-semibold text-lg mb-1">
              Goblins
            </h6>
            <p className="text-gray-to-white-600 text-sm leablackding-relaxed">
              love the green. They're easier to win, but come with lower payout
              multipliers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div>
      {showIndicator && (
        <CustomButton
          buttonType="textBtn"
          onClick={() => setIsModalOpen(true)}
          className="!flex !flex-row !w-fill !items-center !gap-2 !p-2 !md:px-4 !py-3 !lg:mb-0 mb-2 !bg-card text-card-foreground border-(--border-width-card) !border-gray-300 !rounded-lg !w-auto  !h-auto hover:!bg-accent !transition-colors !cursor-pointer"
          classChildren="!flex !flex-row !items-center !gap-2 !text-[14px]"
        >
          <div className="flex items-center gap-2">
            <img
              src={PlayerOddValueLess}
              alt="Goblin emoji"
              width={24}
              height={24}
            />
            <img
              src={PlayerOddValueMore}
              alt="Demon emoji"
              width={24}
              height={24}
            />
          </div>
          <span className="md:text-sm text-[13px] font-medium text-center whitespace-normal break-words lg:whitespace-nowrap">
            Demons & Goblins indicate non-standard payouts.{" "}
            <span className="text-[#35C5CD] font-bold">Learn more</span>
          </span>
        </CustomButton>
      )}

      <CustomModalDialog
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        modalHeaderTitle="Demons & Goblins"
        modalBodyContent={modalContent}
        hideCloseButton={false}
        className="demons-goblins-modal"
        classModalBackdrop="!bg-black/60"
        classModalBody="!overflow-visible !pt-0"
        classModalBodyWrapper="!overflow-visible"
        classModalBase="!max-w-md  !border-none !rounded-lg !px-6 !py-6"
        classModalHeaderTitle="!text-gray-to-white-900"
        placement="center"
      />
    </div>
  );
};
