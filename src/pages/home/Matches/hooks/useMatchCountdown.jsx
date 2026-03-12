// hooks/useMatchCountdown.ts
import { useEffect, useState } from "react";
import { getMsUntilMatch } from "../../../../constants/utility";

export const useMatchCountdown = (matchTimeUtc, showTimer) => {
  const [msLeft, setMsLeft] = useState(() =>
    getMsUntilMatch(matchTimeUtc)
  );

  useEffect(() => {
    if (showTimer) {
      const id = setInterval(() => {
        setMsLeft(getMsUntilMatch(matchTimeUtc));
      }, 1000);

      return () => clearInterval(id);
    }
  }, [matchTimeUtc, showTimer]);

  return msLeft ?? 0;
};
