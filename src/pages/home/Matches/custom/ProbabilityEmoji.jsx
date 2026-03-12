import { useSelector } from "react-redux";

export const PROBABILITY_THRESHOLDS = {
  goblin: 1.35,
  demon: 3.0,
};
export const getProbabilityResult = (odds, probabilityThresholds = PROBABILITY_THRESHOLDS) => {
  if (!odds || odds <= 0) {
    return {
      action: "both",
      emoji: null,
    };
  }

  if (odds <= Number(probabilityThresholds.goblin)) {
    return {
      action: "more",
      emoji: "more",
    };
  }

  if (odds >= Number(probabilityThresholds.demon)) {
    return {
      action: "more",
      emoji: "less",
    };
  }

  return {
    action: "both",
    emoji: null,
  };
};

export const EMOJI_MAP = {
  more: "/assets/images/svg/PlayerOddValueMore.svg",
  less: "/assets/images/svg/PlayerOddValueLess.svg",
};

export const ProbabilityEmoji = ({ odds, variant = "grid" }) => {


  const { goblin, demon } = useSelector(
    state => state.general.siteDetails?.oddsSetting
  );

  const { emoji } = getProbabilityResult(odds, {
    goblin,
    demon
  });
  if (!emoji) return null;

  const src = EMOJI_MAP[emoji];

  if (variant === "grid") {
    return (
      <img
        src={src}
        alt="emoji"
        className="
          w-20 h-20
          md:w-20 md:h-20
          lg:w-20 lg:h-20
          xl:w-20 xl:h-20
          2xl:w-17 2xl:h-17
          3xl:w-20 3xl:h-20
          4xl:w-24 4xl:h-24
        "
      />
    );
  }

  if (variant === "list") {
    return <img src={src} alt="emoji" width={22} height={22} />;
  }

  if (variant === "productDetail") {
    return <img src={src} alt="emoji" width={30} height={30} />;
  }

  return null;
};
