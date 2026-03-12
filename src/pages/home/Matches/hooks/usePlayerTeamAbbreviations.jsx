import React, { useMemo } from "react";
import { GetInitials } from "../../../../constants/utility";

export const usePlayerTeamAbbreviations = () => {
  const teamNames = useMemo(
    () => ({
      NFL: {
        "Arizona Cardinals": "ARI",
        "Atlanta Falcons": "ATL",
        "Baltimore Ravens": "BAL",
        "Buffalo Bills": "BUF",
        "Carolina Panthers": "CAR",
        "Chicago Bears": "CHI",
        "Cincinnati Bengals": "CIN",
        "Cleveland Browns": "CLE",
        "Dallas Cowboys": "DAL",
        "Denver Broncos": "DEN",
        "Detroit Lions": "DET",
        "Green Bay Packers": "GB",
        "Houston Texans": "HOU",
        "Indianapolis Colts": "IND",
        "Jacksonville Jaguars": "JAX",
        "Kansas City Chiefs": "KC",
        "Las Vegas Raiders": "LV",
        "Los Angeles Chargers": "LAC",
        "Los Angeles Rams": "LAR",
        "Miami Dolphins": "MIA",
        "Minnesota Vikings": "MIN",
        "New England Patriots": "NE",
        "New Orleans Saints": "NO",
        "New York Giants": "NYG",
        "New York Jets": "NYJ",
        "Philadelphia Eagles": "PHI",
        "Pittsburgh Steelers": "PIT",
        "San Francisco 49ers": "SF",
        "Seattle Seahawks": "SEA",
        "Tampa Bay Buccaneers": "TB",
        "Tennessee Titans": "TEN",
        "Washington Commanders": "WAS",
      },
      NBA: {
        "Atlanta Hawks": "ATL",
        "Boston Celtics": "BOS",
        "Brooklyn Nets": "BKN",
        "Charlotte Hornets": "CHA",
        "Chicago Bulls": "CHI",
        "Cleveland Cavaliers": "CLE",
        "Dallas Mavericks": "DAL",
        "Denver Nuggets": "DEN",
        "Detroit Pistons": "DET",
        "Golden State Warriors": "GSW",
        "Houston Rockets": "HOU",
        "Indiana Pacers": "IND",
        "Los Angeles Clippers": "LAC",
        "Los Angeles Lakers": "LAL",
        "Memphis Grizzlies": "MEM",
        "Miami Heat": "MIA",
        "Milwaukee Bucks": "MIL",
        "Minnesota Timberwolves": "MIN",
        "New Orleans Pelicans": "NOP",
        "New York Knicks": "NYK",
        "Oklahoma City Thunder": "OKC",
        "Orlando Magic": "ORL",
        "Philadelphia 76ers": "PHI",
        "Phoenix Suns": "PHX",
        "Portland Trail Blazers": "POR",
        "Sacramento Kings": "SAC",
        "San Antonio Spurs": "SAS",
        "Toronto Raptors": "TOR",
        "Utah Jazz": "UTA",
        "Washington Wizards": "WAS",
      },
      NHL: {
        "Anaheim Ducks": "ANA",
        "Arizona Coyotes": "ARI",
        "Boston Bruins": "BOS",
        "Buffalo Sabres": "BUF",
        "Calgary Flames": "CGY",
        "Carolina Hurricanes": "CAR",
        "Chicago Blackhawks": "CHI",
        "Colorado Avalanche": "COL",
        "Columbus Blue Jackets": "CBJ",
        "Dallas Stars": "DAL",
        "Detroit Red Wings": "DET",
        "Edmonton Oilers": "EDM",
        "Florida Panthers": "FLA",
        "Los Angeles Kings": "LAK",
        "Minnesota Wild": "MIN",
        "Montreal Canadiens": "MTL",
        "Nashville Predators": "NSH",
        "New Jersey Devils": "NJD",
        "New York Islanders": "NYI",
        "New York Rangers": "NYR",
        "Ottawa Senators": "OTT",
        "Philadelphia Flyers": "PHI",
        "Pittsburgh Penguins": "PIT",
        "San Jose Sharks": "SJS",
        "Seattle Kraken": "SEA",
        "St. Louis Blues": "STL",
        "Tampa Bay Lightning": "TBL",
        "Toronto Maple Leafs": "TOR",
        "Vancouver Canucks": "VAN",
        "Vegas Golden Knights": "VGK",
        "Washington Capitals": "WSH",
        "Winnipeg Jets": "WPG",
      },
      NCAAF: {
        "Southern Miss": "USM",
        Clemson: "CLEM",
        "New Mexico": "UNM",
        BYU: "BYU",
        "Western Kentucky": "WKU",
        UTSA: "UTSA",
        Houston: "HOU",
        "Utah State": "USU",
        "Washington State": "WSU",
        "San Diego State": "SDSU",
        Tennessee: "TENN",
        Oregon: "ORE",
        Alabama: "ALA",
        UConn: "UCONN",
        "Texas Tech": "TTU",
        "Georgia Tech": "GT",
        Indiana: "IND",
        Michigan: "MICH",
        "Miami (OH)": "M-OH",
        Georgia: "UGA",
        Army: "ARMY",
        California: "CAL",
        TCU: "TCU",
        "Louisiana Tech": "LTU",
        "Central Michigan": "CMU",
        "Fresno State": "FRES",
        Missouri: "MIZ",
        USC: "USC",
        "Florida International": "FIU",
        Ohio: "OHIO",
        Minnesota: "MINN",
        Northwestern: "NW",
        "North Texas": "UNT",
        Louisville: "LOU",
        Pittsburgh: "PITT",
        LSU: "LSU",
        "Hawai'i": "HAW",
        "Ohio State": "OSU",
        "East Carolina": "ECU",
        "Coastal Carolina": "CCU",
        Illinois: "ILL",
        Virginia: "UVA",
        "App State": "APP",
        "Georgia Southern": "GASO",
        "Ole Miss": "MISS",
        Toledo: "TOL",
        UNLV: "UNLV",
        Texas: "TEX",
        "Penn State": "PSU",
        Miami: "MIA",
      },
      EPL: {
        Arsenal: "ARS",
        "Aston Villa": "AVL",
        Bournemouth: "BOU",
        Brentford: "BRE",
        "Brighton & Hove Albion": "BHA",
        Burnley: "BUR",
        Chelsea: "CHE",
        "Crystal Palace": "CRY",
        Everton: "EVE",
        Fulham: "FUL",
        "Leeds United": "LEE",
        Liverpool: "LIV",
        "Manchester City": "MCI",
        "Manchester United": "MUN",
        "Newcastle United": "NEW",
        "Nottingham Forest": "NFO",
        Sunderland: "SUN",
        "Tottenham Hotspur": "TOT",
        "West Ham United": "WHU",
        "Wolverhampton Wanderers": "WOL",
      },
      MLB: {
        "Arizona Diamondbacks": "ARI",
        "Atlanta Braves": "ATL",
        "Baltimore Orioles": "BAL",
        "Boston Red Sox": "BOS",
        "Chicago Cubs": "CHC",
        "Chicago White Sox": "CWS",
        "Cincinnati Reds": "CIN",
        "Cleveland Guardians": "CLE",
        "Colorado Rockies": "COL",
        "Detroit Tigers": "DET",
        "Houston Astros": "HOU",
        "Kansas City Royals": "KC",
        "Los Angeles Angels": "LAA",
        "Los Angeles Dodgers": "LAD",
        "Miami Marlins": "MIA",
        "Milwaukee Brewers": "MIL",
        "Minnesota Twins": "MIN",
        "New York Mets": "NYM",
        "New York Yankees": "NYY",
        "Oakland Athletics": "OAK",
        "Philadelphia Phillies": "PHI",
        "Pittsburgh Pirates": "PIT",
        "San Diego Padres": "SD",
        "San Francisco Giants": "SF",
        "Seattle Mariners": "SEA",
        "St. Louis Cardinals": "STL",
        "Tampa Bay Rays": "TB",
        "Texas Rangers": "TEX",
        "Toronto Blue Jays": "TOR",
        "Washington Nationals": "WSH",
      },
      UEFA: {
        "Real Madrid": "RMA",
        "FC Barcelona": "BAR",
        "Atletico Madrid": "ATM",
        "Sevilla": "SEV",
        "Valencia": "VAL",

        "Manchester United": "MUN",
        "Manchester City": "MCI",
        "Liverpool": "LIV",
        "Arsenal": "ARS",
        "Chelsea": "CHE",
        "Tottenham Hotspur": "TOT",
        "Newcastle United": "NEW",
        "Aston Villa": "AVL",
        "West Ham United": "WHU",

        "Bayern Munich": "BAY",
        "Borussia Dortmund": "BVB",
        "RB Leipzig": "RBL",
        "Bayer Leverkusen": "LEV",

        "Paris Saint-Germain": "PSG",
        "Marseille": "MAR",
        "Lyon": "LYO",
        "Monaco": "MON",

        "Juventus": "JUV",
        "AC Milan": "MIL",
        "Inter Milan": "INT",
        "Napoli": "NAP",
        "AS Roma": "ROM",
        "Lazio": "LAZ",
        "Atalanta": "ATA",

        "Ajax": "AJA",
        "PSV Eindhoven": "PSV",
        "Feyenoord": "FEY",

        "Benfica": "BEN",
        "Porto": "POR",
        "Sporting CP": "SCP",

        "Galatasaray": "GAL",
        "Fenerbahce": "FEN",
        "Besiktas": "BES",

        "Celtic": "CEL",
        "Rangers": "RAN",

        "Shakhtar Donetsk": "SHA",
        "Dynamo Kyiv": "DYK",

        "Qarabag": "QAR",
        "Red Star Belgrade": "RSB",
        "Young Boys": "YB"
      }
    }),
    []
  );

  const normalize = (str = "") => {
    if (typeof str !== "string") return "";
    return str
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z]/g, "");
  };

  const normalaizedLeague = (league = "") => {
    if (league.startsWith("NFL")) return "NFL";
    if (league.startsWith("NBA")) return "NBA";
    if (league.startsWith("NCAAF") || league.startsWith("NCAA")) return "NCAAF";
    if (league.startsWith("NHL")) return "NHL";
    if (league.startsWith("EPL")) return "EPL";
    if (league.startsWith("MLB")) return "MLB";
    if (league.startsWith("UEFA")) return "UEFA";
    return league;
  };
  const getTeamAbbreviation = (league, teamName) => {
    const baseLeague = normalaizedLeague(league);
    const leagueData = teamNames[baseLeague];
    const getInitials = GetInitials(teamName, true)
    if (leagueData && leagueData[teamName]) {
      return leagueData[teamName];
    }
    const normalizedInput = normalize(teamName);
    for (const [fullname, abbr] of Object.entries(leagueData ?? {})) {
      if (normalize(fullname).includes(normalizedInput)) {
        return abbr;
      }
    }

    return getInitials;
  };
  return {
    getTeamAbbreviation,
  };
};
