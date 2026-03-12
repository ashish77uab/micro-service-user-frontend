
import { useMemo } from "react";
import happyEmoji from '../../../../../public/assets/images/png/emojiHpy.png'
import sadEmoji from '../../../../../public/assets/images/png/emojiSad.png'
export const useOddsProbability = (player) => {
  return useMemo(() => {
    if (!player) {
      return {
        moreProbability: null,
        lessProbability: null,
        moreEmoji: null,
        lessEmoji: null,
      };
    }

    const americanOddsToProbability = (odds) => {
      if (!odds) return null;
      
      const numericOdds = Number(odds);
      
      if (numericOdds >= 0) {
        return (100 / (numericOdds + 100)) * 100;
      } else {
        return (Math.abs(numericOdds) / (Math.abs(numericOdds) + 100)) * 100;
      }
    };

    const decimalOddsToProbability = (odds) => {
      if (!odds) return null;
      
      const numericOdds = Number(odds);
      return (1 / numericOdds) * 100;
    };

    const getProbability = (oddsValue) => {
      if (!oddsValue) return null;
      
      const numericOdds = Number(oddsValue);
      
      if (numericOdds > 0 && numericOdds < 10) {
        return decimalOddsToProbability(numericOdds);
      }
      return americanOddsToProbability(numericOdds);
    };

    const moreProbability = getProbability(player.oddMoreValue);
    const lessProbability = getProbability(player.oddLessValue);

    if (!moreProbability || !lessProbability) {
      return {
        moreProbability: moreProbability ? moreProbability.toFixed(1) : null,
        lessProbability: lessProbability ? lessProbability.toFixed(1) : null,
        moreEmoji: null,
        lessEmoji: null,
      };
    }

    const isMoreWinner = moreProbability > lessProbability;
    const isLessWinner = lessProbability > moreProbability;
    
    const winnerEmoji = happyEmoji;
    const looserEmoji=sadEmoji

    return {
      moreProbability: moreProbability.toFixed(1),
      lessProbability: lessProbability.toFixed(1),
      // moreProbability: 1.5,
      // lessProbability: 1.5,
      moreEmoji: isMoreWinner ? winnerEmoji : null,
      lessEmoji: isLessWinner ? looserEmoji : null,
      // isMoreFavorable: isMoreWinner,
      // isLessFavorable: isLessWinner,
    
    };
  }, [player]);
};