import { useMemo } from "react";
import PulsatingEffect from "../../../assets/icons/components/PulsatingEffect";

export const usePickResult = (pick, lineupStatus) => {
  const selection = pick?.selection;
  const projectionValue = Number(pick?.projection);
  const score = pick?.playerOdds?.scores;

  const passValue = projectionValue;

  const scoresVlaue = useMemo(() => {
    if (!score || score == 0) {
      if (lineupStatus === "lost" || lineupStatus === "won") {
        return passValue;
      }
    }
    return Number(score);
  }, [lineupStatus, passValue, score]);


  const isWin = selection === "more" ? true : false;

  const isCorrect = pick?.isCorrect;

  const progressPercentage = (() => {
    if (scoresVlaue === 0 || !passValue) return 0;

    if (selection === "more") {
      if (scoresVlaue >= projectionValue) return 100;
      return Math.min((scoresVlaue / projectionValue) * 100, 100);
    }

    return Math.min((scoresVlaue / projectionValue) * 100, 100);
  })();



  return {
    selection,
    scores: scoresVlaue,
    passValue,
    isWin,
    isCorrect,
    progressPercentage,
    status: pick?.playerOdds?.fantasyMatch?.status,
  };
};
