"use client";
import CustomButton from "../../../../components/common/CustomButton/CustomButton";
import {
  AutoAcceptToggle,
  EntryFeeCard,
  SelectedPickCard,
  ToWinCard,
} from "./SelectedPickCard";
import { Loader2 } from "lucide-react";
import { getLineupsPostStructure } from "../../../../redux/thunk/matches.thunks";
import PlayerPickCard from "../custom/PlayerPickCard/PlayerPickCard";
import CustomModalDialog from "../../../../components/common/CustomModalDialog/CustomModalDialog";
import { useSelectedLineup } from "../hooks/useSelectedLineup";

export default function SelectedLineup() {
  const {
    referralAmount,
    toWinAmount,
    handleBetPlacement,
    handleLogin,
    error,
    setError,
    walletAmount,
    handleToggleAutoAccept,
    autoAccept,
    setIsFaqModalOpen,
    setSelectedPlay,
    isFaqModalOpen,
    clearPicks,
    lineupConfigurationLoading,
    faqModalContent,
    t,
    isLoggedIn,
    loading,
    picks,
    dispatch,
    selectedPlay,
    lineupConfiguration,
    entryFee,
    setEntryFee,
    selectionError
  } = useSelectedLineup();

  return (
    <>
      {selectionError?.isError && <div className="p-2 py-4 bg-red-600 text-sm text-white rounded-md"> <b>{selectionError?.type}</b> : {selectionError?.message}</div>}

      <div className="w-full flex-1 bg-accent rounded-xl mt-6 md:mt-0 p-3 flex flex-col gap-3 max-h-[650px]">
        {picks?.length ? (
          <div className="flex justify-between items-center">
            <h3 className="text-foreground font-semibold">
              {t("matches.currentLineup")}{" "}
              <span className="text-gray-500 font-normal">
                {picks.length
                  ? `${picks.length} pick${picks.length > 1 ? "s" : ""}`
                  : "— none"}
              </span>
            </h3>
            <CustomButton
              disabled={lineupConfigurationLoading}
              className={"!text-foreground"}
              onClick={() => {
                dispatch(
                  getLineupsPostStructure({
                    oddValues: [],
                  })
                );
                dispatch(clearPicks);
              }}
            >
              Clear All
            </CustomButton>
          </div>
        ) : (
          <></>
        )}
        <div className=" overflow-y-auto custom-scrollbar grow">
          {!picks.length ? (
            <div className=" flex flex-col justify-center items-center border-[#E6E6E6] p-6 ">
              <img
                src="/assets/images/webp/NoSelectedPlayers.webp"
                alt="NoSelectedMatchIcon"
                className="w-20 h-20 object-cover"
              />
              <span className="font-semibold text-foreground text-md">
                {" "}
                {t("matches.noPlayersSelected")}
              </span>
              <span className="text-sm text-foreground font-normal">
                {t("matches.ClickPlayerstoleft")}
              </span>
            </div>
          ) : (
            <>

              <div className="flex flex-col gap-2">
                {picks.map((p) => (
                  <PlayerPickCard player={p} variant="list" getSelectedMarketLeagues={p?.marketLeaguage} />
                ))}
              </div>

              {picks?.length < 2 && <div className=" flex flex-col justify-center items-center border-[#E6E6E6] p-6 ">
                <img
                  src="/assets/images/webp/NoSelectedPlayers.webp"
                  alt="NoSelectedMatchIcon"
                  className="w-20 h-20 object-cover"
                />
                <span className="font-semibold text-foreground text-md">
                  {" "}
                  {t("matches.selectTwoPlayers")}
                </span>
                <span className="text-sm text-foreground font-normal">
                  {t("matches.ClickPlayerstoleft")}
                </span>
              </div>}
            </>
          )}

          <SelectedPickCard
            isPicks={picks?.length}
            setSelectedPlay={setSelectedPlay}
            selectedPlay={selectedPlay}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <EntryFeeCard
            lineupConfiguration={lineupConfiguration}
            entryFee={entryFee}
            walletAmount={walletAmount}
            t={t}
            setEntryFee={setEntryFee}
            setError={setError}
            error={error}
          />
          <ToWinCard toWinAmount={toWinAmount} t={t} />
        </div>
        <div className="">
          {isLoggedIn && (
            <div className="flex gap-2 px-1">
              <span className="text-[12.6px] text-foreground">
                Balance: ${Number(walletAmount).toFixed(2)}
              </span>
              <span className="text-[12.6px] text-foreground">Promo: ${referralAmount}</span>
            </div>
          )}
          <div
            onClick={() => setIsFaqModalOpen(true)}
            className="flex flex-col gap-3  py-2"
          >
            <p className="text-xs bg-sub-accent p-1  rounded-md  text-foreground">
              {t("matches.reversionlineupDec")}
              <span className="text-blue-500 underline cursor-pointer ml-1">
                {t("matches.learnMore")}
              </span>
            </p>
          </div>
          <div className="py-2">
            <AutoAcceptToggle
              autoAccept={autoAccept}
              onToggle={handleToggleAutoAccept}
              showText={t("matches.autoAcceptDec")}
            />
          </div>
          {!isLoggedIn ? (
            <CustomButton
              onClick={handleLogin}
              className="w-full cursor-pointer min-h-12 rounded-lg bg-[#35C5CD] hover:bg-[#45b8b1] transition-colors shadow-sm text-white text-base font-semibold"
            >
              {t("buttonText.logIn")}
            </CustomButton>
          ) : (
            <CustomButton
              disabled={error || selectionError?.isError}
              onClick={handleBetPlacement}

              className={`w-full cursor-pointer min-h-12 rounded-lg bg-[#35C5CD] hover:bg-[#45b8b1] transition-colors shadow-sm text-white text-base font-semibold`}
            >
              {loading ? (
                <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
              ) : (
                t("buttonText.submitlineup")
              )}
            </CustomButton>
          )}
        </div>
        <CustomModalDialog
          isOpen={isFaqModalOpen}
          onOpenChange={setIsFaqModalOpen}
          modalHeaderTitle="Reverted Pick Payouts"
          modalBodyContent={faqModalContent}
          hideCloseButton={false}
          classModalHeaderTitle="!text-foreground text-start px-6 !text-[20px]"
          classModalBase="!max-w-2xl !border !border-none !rounded-lg  p-6"
          classModalBody="!text-foreground"
          scrollBehavior="inside"
          classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
          classCloseIcon="!w-3 !h-3 !text-gray-400"
          preventCloseOnOutsideClick={true}
        />
      </div >
    </>
  );
}
