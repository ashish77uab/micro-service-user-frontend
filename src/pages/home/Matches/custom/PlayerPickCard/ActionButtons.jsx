import { memo, useCallback } from "react";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";

const ActionButtons = memo(
  ({ layout, isMore, isLess, onMoreClick, onLessClick, t, visibleAction, variant = 'grid' }) => {


    const getButtonClass = useCallback(
      (isActive) =>
        ` cursor-pointer rounded-full text-sm font-medium border border-[#35C5CD] transition-colors ${layout.buttonClass} ${isActive
          ? "bg-[#35C5CD] text-white"
          : "bg-white text-gray-700 hover:bg-gray-100"
        }`,
      [layout.buttonClass]
    );


    const clickHandle = (handler = () => { }, isActive) => {

      if (variant === "list" && isActive) return;

      return handler;
    };




    return (
      <div className={layout.buttonsWrapper}>
        {(visibleAction === "more" || visibleAction === "both") && (
          <CustomButton
            onClick={clickHandle(onMoreClick, isMore)}
            className={getButtonClass(isMore)}
          >
            {t("buttonText.more")}
          </CustomButton>
        )}

        {(visibleAction === "less" || visibleAction === "both") && (
          <CustomButton
            onClick={clickHandle(onLessClick, isLess)}
            className={getButtonClass(isLess)}
          >
            {t("buttonText.less")}
          </CustomButton>
        )}
      </div>
    );
  }
);
ActionButtons.displayName = "ActionButtons";


export default ActionButtons;