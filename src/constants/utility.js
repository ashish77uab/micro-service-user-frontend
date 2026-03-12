import { Combine_Correlated_Market } from ".";

export const dateISOConversion = (date) => {
  if (date) {
    const isoString = new Date(date).toISOString();
    return isoString;
  }
  return "";
};

export const dateConversion = (isoDate) => {
  if (isoDate) {
    const formattedDate = new Date(isoDate).toISOString().split("T")[0];
    return formattedDate;
  }
  return "";
};
export const formatDateToISO = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};
export const formatTimeToAMPM = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  let hours = date.getHours();
  let minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;
  minutes = String(minutes).padStart(2, "0");

  return `${hours}:${minutes} ${ampm}`;
};

export const formatDateWithTime = (dateValue) => {
  if (!dateValue) return "N/A";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;
  return `${year}-${month}-${day} ${hours}:${minutes} ${ampm}`;
};
export const formatTimeWithDay = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

  const timeString = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${dayName} ${timeString}`;
};

export const formatMonthDateYear = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

export const formatMonthDateYearWithTime = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
};


export const removeDialCodeFromNumber = (dialCode, number) => {
  const dialCodeWithoutSign = dialCode?.replace(/^\+/, "");
  if (number && dialCodeWithoutSign && number.startsWith(dialCodeWithoutSign)) {
    return number.slice(dialCodeWithoutSign.length);
  }
  return number || "";
};

export const objectToFormData = (obj, form, namespace) => {
  const fd = form || new FormData();
  let formKey;

  for (const property in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, property)) {
      if (namespace) {
        formKey = `${namespace}[${property}]`;
      } else {
        formKey = property;
      }

      if (
        typeof obj[property] === "object" &&
        !(obj[property] instanceof File)
      ) {
        if (obj[property] instanceof Date) {
          fd.append(formKey, obj[property].toISOString());
        } else {
          objectToFormData(obj[property], fd, property);
        }
      } else {
        fd.append(formKey, obj[property]);
      }
    }
  }

  return fd;
};

export const GetInitials = (name, isHeader) => {
  if (!name) return "";

  const parts = name.split(" ").filter(Boolean);

  if (isHeader) {
    return parts.map(word => word[0].toUpperCase()).join("");
  }

  if (parts.length === 1) {
    return parts[0];
  }

  return parts.map((word) => word[0].toUpperCase()).join("");
};

export const getMsUntilMatch = (matchTimeUtc) => {
  const now = Date.now();
  const matchTime = new Date(matchTimeUtc).getTime();
  return matchTime - now;
};

export const isWithinTwoHours = (matchTimeUtc) => {
  return getMsUntilMatch(matchTimeUtc) <= 2 * 60 * 60 * 1000;
};

export const isMatchStarted = (matchTimeUtc) => {
  return getMsUntilMatch(matchTimeUtc) <= 0;
};

export const formatCountdown = (ms) => {
  if (ms <= 0) return "00:00";

  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  return h > 0
    ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;

};





export function transformOddDetails(oddDetails) {

  console.log(oddDetails, 'odd detauls');

  if (!Array.isArray(oddDetails)) return [];

  const grouped = oddDetails.reduce((acc, item) => {
    if (!item || typeof item !== "object") return acc;

    const value = item.value;
    const type = item.type?.toLowerCase()?.trim();

    if (!value || (type !== "over" && type !== "under")) {
      return acc;
    }

    if (!acc[value]) {
      acc[value] = {
        value,
        odds: {}
      };
    }

    acc[value].odds[type] = {
      us: item.us ?? null,
      dp3: item.dp3 ?? null
    };

    return acc;
  }, {});



  return Object.values(grouped).sort(
    (a, b) => Number(a.value) - Number(b.value)
  );
}





export const groupByLeagueAndMatch = (data) => {
  const map = {};

  data?.forEach((item) => {
    const league = item?.playerOdds?.fantasyLeague;
    const match = item?.playerOdds?.fantasyMatch;

    const key = `${league?.id}_${item?.matchId}`;

    if (!map[key]) {
      map[key] = {
        leagueId: league?.id,
        leagueName: league?.name,
        matchId: item?.matchId,
        matchTime: item?.playerOdds?.matchTimeUtc,
        homeTeam: item?.playerOdds?.homeTeamName,
        awayTeam: item?.playerOdds?.awayTeamName,
        status: match?.status,
        players: []
      };
    }

    map[key].players.push({
      ...item,
    });
  });

  return Object.values(map);
};







export const cleanedPhoneCode = (values) => values?.replace(/^\D+/, "");





export const validateCorrelatedSelections = (selectedPicks) => {
  if (!selectedPicks?.length) return { isValid: true };

  const playerMap = new Map();

  for (const pick of selectedPicks) {
    const playerId = pick?.playerId;
    if (!playerMap.has(playerId)) {
      playerMap.set(playerId, []);
    }
    playerMap.get(playerId).push(pick);
  }

  for (const picks of playerMap.values()) {

    const valueMap = new Map();

    for (const pick of picks) {
      const value = pick?.selectedOdd?.value;
      if (!valueMap.has(value)) {
        valueMap.set(value, []);
      }
      valueMap.get(value).push(pick);
    }

    for (const sameValuePicks of valueMap.values()) {
      if (sameValuePicks.length < 2) continue;

      const leagueId = Number(
        sameValuePicks[0]?.fantasyLeague?.id
      );

      const leagueMarkets = Combine_Correlated_Market?.[leagueId];
      if (!leagueMarkets) continue;

      const selectedMarketSet = new Set();

      for (const pick of sameValuePicks) {
        const marketId = Number(pick?.fantasyMarket?.marketId);

        for (const existingMarket of selectedMarketSet) {
          const correlatedFromExisting =
            leagueMarkets?.[existingMarket]?.map(m => Number(m.id)) || [];

          const correlatedFromCurrent =
            leagueMarkets?.[marketId]?.map(m => Number(m.id)) || [];

          if (
            correlatedFromExisting.includes(marketId) ||
            correlatedFromCurrent.includes(existingMarket)
          ) {
            return {
              isValid: false,
              message:
                "Correlated markets with same projection value are not allowed for the same player."
            };
          }
        }

        selectedMarketSet.add(marketId);
      }
    }
  }

  return { isValid: true };
};