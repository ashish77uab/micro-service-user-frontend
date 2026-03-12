"use client";
import React, { useEffect, useMemo, useCallback, memo, useState } from "react";
import { useSelector } from "react-redux";
import CustomModalDialog from "../../../../components/common/CustomModalDialog/CustomModalDialog";
import { Info } from 'lucide-react';
import FaqDataModal from "./FaqDataModal";
import { FAQ_DATA } from "../../../ResponsibleGaming/constants";

export const PlayCard = memo(({ option, selectedPlay, onSelect }) => {
  const active = selectedPlay === option.key;

  const handleClick = useCallback(() => {
    onSelect(option.key);
  }, [onSelect, option.key]);

  return (
    <div
      className="relative rounded-lg p-4 cursor-pointer transition-all bg-[#DFDFDF]"
      onClick={handleClick}
    >
      {active && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-[#4ECDC4] rounded-full grid place-items-center">
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
      )}
      <h3 className="text-base font-semibold text-black mb-2">
        {option.title}
      </h3>
      <p className="text-xs text-gray-600 mb-3">{option.description}</p>

      <div className="space-y-2">
        {option.payouts.map((p, idx) => (
          <>
            <div key={idx} className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-xs text-gray-600">{p.label}</span>
                {p.guarantee && (
                  <span className="text-[12px] font-semibold">
                    {p.guarantee}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold bg-[#4ECDC4] text-black px-2 py-0.5 rounded">
                {p.value}
              </span>
            </div>
            {idx === 0 && (
              <div className="text-xs text-gray-950 font-semibold">Minimum Gurantee</div>
            )}
          </>
        ))}
      </div>
    </div>
  );
});
PlayCard.displayName = "PlayCard";

export const EntryFeeCard = memo(
  ({
    entryFee,
    walletAmount,
    t,
    setEntryFee,
    lineupConfiguration,
    error,
    setError,
  }) => {


    const playerConfiguration = lineupConfiguration?.playerConfiguration?.[0] ?? {};
    const picks = useSelector((s) => s.matches.selectedMatches);


    const max = playerConfiguration?.[picks?.length]?.max ?? lineupConfiguration?.maximumEntryFee;
    const min = playerConfiguration?.[picks?.length]?.min ?? lineupConfiguration?.minimumEntryFee;


    useEffect(() => {
      if (entryFee && walletAmount < entryFee) {
        setError("Low balance");
      } else if (entryFee < min) {
        setError(`$${min} Min`);
      } else if (entryFee > max) {
        setError(`$${max} Max`);
      } else {
        setError("");
      }
    }, [
      entryFee,
      walletAmount,
      max,
      min,
    ]);

    const handleChange = (e) => {
      const value = e.target.value;

      if (value === "") {
        setEntryFee("");
        setError("");
        return;
      }

      const numValue = Number(value);
      if (!isNaN(numValue)) {
        setEntryFee(numValue);
      }
    };

    return (
      <div
        className={`bg-sub-accent rounded-lg p-2 flex flex-col ${error ? "border border-red-500" : "border-0"
          }`}
      >
        <div className="flex justify-between">
          <span className="text-xs text-sub-accent-foreground font-normal mb-1">
            {t("matches.entryFee")}
          </span>

          {error && (
            <span className=" right-0 text-xs text-red-500 font-medium mt-1">
              {error}
            </span>
          )}
        </div>

        <div className="flex items-center relative">
          <span className="text-xl font-bold text-sub-accent-foreground mr-1 absolute left-2 pointer-events-none">
            $
          </span>
          <input
            type="number"
            value={entryFee}
            onChange={handleChange}
            // onBlur={handleBlur}
            min={lineupConfiguration?.minimumEntryFee}
            max={lineupConfiguration?.maximumEntryFee}
            className="text-xl font-bold text-sub-accent-foreground pl-6 pr-2 py-1 bg-transparent w-full outline-none appearance-none"
            style={{
              MozAppearance: "textfield",
            }}
          // placeholder={lineupConfiguration?.minimumEntryFee}
          />
          <style>{`
          /* Remove spinner arrows for Chrome, Safari, Edge */
          input[type='number']::-webkit-inner-spin-button,
          input[type='number']::-webkit-outer-spin-button {
            -webkit-appearance: none;
            margin: 0;
          }
        `}</style>
        </div>
      </div>
    );
  }
);
EntryFeeCard.displayName = "EntryFeeCard";

export const ToWinCard = memo(({ toWinAmount }) => (
  <div className="bg-sub-accent rounded-lg p-2 flex flex-col">
    <span className="text-xs text-gray-500 font-normal mb-1">To Win</span>
    <span className="text-xl font-bold text-sub-accent-foreground">${toWinAmount}</span>
  </div>
));
ToWinCard.displayName = "ToWinCard";

export const AutoAcceptToggle = memo(({ autoAccept, onToggle, showText }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInfoClick = (e) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };
  const modalContent = (
    <div className="flex flex-col text-center gap-4 text-foreground py-4">
      <p className="text-base ">
        Projections may change while you are building your Lineup.
      </p>

      <div className="space-y-4">
        <div>
          <p className=" text-base ">
            Turn this setting{" "}
            <span className="text-[#35C5CD] font-semibold">ON</span> to ignore
            change notifications and automatically accept changes.
          </p>
        </div>

        <div>
          <p className=" text-base ">
            Turn this setting{" "}
            <span className="text-[#35C5CD] font-semibold">OFF</span> to receive
            in-app notifications and manually accept changes.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`flex items-center ${showText ? "gap-3" : ""}  `}>
      <div className="relative cursor-pointer" onClick={onToggle}>
        <div
          className={`w-10 h-6 rounded-full shadow-inner transition-colors duration-200 ${autoAccept ? "bg-[#4ECDC4]" : "bg-gray-300"
            }`}
        >
          <div
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-200 ${autoAccept ? "translate-x-5" : "translate-x-1"
              }`}
          />
        </div>
      </div>
      <span
        className="text-sm text-sub-accent-foreground  flex items-center gap-1 cursor-pointer select-none"
        onClick={handleInfoClick}
      >
        {showText}
        <Info size={20} color="#35C5CD" />
      </span>
      <CustomModalDialog
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        modalHeaderTitle="Auto-accept projection changes"
        modalBodyContent={modalContent}
        hideCloseButton={false}
        classModalBase="!max-w-md !border !border-none !rounded-lg p-8"
        classModalHeaderTitle="!text-foreground !text-[20px]"
        classModalBody="!text-black"
        classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
        classCloseIcon="!w-3 !h-3 !text-gray-400"
        preventCloseOnOutsideClick={true}
      />
    </div>
  );
});
AutoAcceptToggle.displayName = "AutoAcceptToggle";



export const SelectedPickCard = memo(
  ({ isPicks, setSelectedPlay, selectedPlay }) => {
    const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
    const { lineupPosts } = useSelector((state) => state.matches);
    const picksCount = useMemo(() => isPicks, [isPicks]);

    const showFlex = Boolean(lineupPosts?.flexPayoutStructure?.length);
    const showPower = Boolean(lineupPosts?.powerPayoutStructure?.length);

    const buildPayoutsFromApi = (structure) => {
      if (!Array.isArray(structure)) return [];

      const payouts = [];
      let firstPlace = null;

      structure.forEach((item) => {
        const [key, value] = Object.entries(item)[0];

        if (key === "1st") {
          firstPlace = {
            label: "1st place pays",
            value: `${value}X`,
          };
        } else {
          payouts.push({
            label: `${key} correct pays`,
            value: `${value}X`,
          });
        }
      });

      return { firstPlace, payouts };
    };

    const playOptions = useMemo(() => {
      if (!lineupPosts) return [];

      const options = [];

      if (showFlex) {
        const { firstPlace, payouts } = buildPayoutsFromApi(
          lineupPosts.flexPayoutStructure
        );
        const flexPayouts = picksCount > 4 ? payouts.slice(0, 3) : payouts;

        options.push({
          key: "flex",
          title: "Flex Play",
          description: `You must hit ${flexPayouts[flexPayouts.length - 1]?.label || ""
            } out of ${picksCount}`,
          payouts: [...(firstPlace ? [firstPlace] : []), ...flexPayouts],
        });
      }

      if (showPower) {
        const { firstPlace, payouts } = buildPayoutsFromApi(
          lineupPosts.powerPayoutStructure
        );

        options.push({
          key: "power",
          title: "Power Play",
          description: `You must hit ${picksCount || ""} out of ${picksCount}`,
          payouts: [...(firstPlace ? [firstPlace] : []), ...payouts],
        });
      }

      return options;
    }, [lineupPosts, showFlex, showPower, picksCount]);

    useEffect(() => {
      if (playOptions.length > 0) {
        const isValid = playOptions.some((opt) => opt.key === selectedPlay);
        if (!isValid) {
          setSelectedPlay(playOptions[0].key);
        }
      } else {
        setSelectedPlay(null);
      }
    }, [playOptions, selectedPlay]);

    const hasPlayOptions = useMemo(
      () => picksCount > 0 && playOptions.length > 0,
      [picksCount, playOptions.length]
    );

    return (
      <div className="w-full  rounded-xl p-4 flex flex-col gap-4">
        {hasPlayOptions && (
          <> <div className="grid grid-cols-2 gap-3">
            {playOptions.map((o) => (
              <PlayCard
                key={o.key}
                option={o}
                selectedPlay={selectedPlay}
                onSelect={setSelectedPlay}
              />
            ))}
          </div>
            <p onClick={() => setIsFaqModalOpen(true)} className="text-[12px] cursor-pointer text-player-card-list-foreground-700">
              In the event of contest ties, contest payouts are shared if you
              qualify for the 1st place prize and the Minimum Guarantee payout, you
              will receive whichever payout is higher
              <Info className="inline-block ml-2" size={20} color="#35C5CD" />

            </p>
          </>
        )}

        <CustomModalDialog
          isOpen={isFaqModalOpen}
          onOpenChange={setIsFaqModalOpen}
          modalHeaderTitle=""
          modalBodyContent={<FaqDataModal data={FAQ_DATA} />}
          hideCloseButton={false}
          classModalBase="!max-w-2xl !border !border-none !rounded-lg  p-9"
          classModalBody="!text-black"
          scrollBehavior="inside"
          classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
          classCloseIcon="!w-3 !h-3 !text-gray-400"
        />
      </div>
    );
  }
);

SelectedPickCard.displayName = "SelectedPickCard";
