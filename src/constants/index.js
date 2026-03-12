/* ==========================================================================
  LANGUAGES
  ========================================================================== */
export const LANGUAGES = [
  { label: "English", languageCode: "EN" },
  { label: "German", languageCode: "DE" },
  { label: "Spanish", languageCode: "ES" },
  { label: "French", languageCode: "FR" },
  { label: "Portuguese", languageCode: "PT" },
  { label: "Russian", languageCode: "RU" },
];

/* ==========================================================================
LocalStorage / Cookie data
========================================================================== */
export const TOKEN = "access-token";
export const LANGUAGE = "local_language";

/* ==========================================================================
  TOASTER / NOTIFICATION Types
========================================================================== */
export const TOASTER_TYPE = Object.freeze({
  success: "success",
  error: "error",
  warning: "warning",
  info: "info",
});

/* ==========================================================================
  KYC DOCUMENT STATUS
========================================================================== */

export const KYC_STATUS = {
  REJECTED: "rejected",
  REQUESTED: "requested",
  PENDING: "pending",
  APPROVED: "approved",
};




export const PLAY_TYPE_MAP = {
  'more': 'over',
  'less': 'under'
}


export const DIALED_COUNTRY_CODE = {
  "1": "us",       // USA & NANP (default)
  "1242": "bs",    // Bahamas
  "1246": "bb",    // Barbados
  "1264": "ai",    // Anguilla
  "1268": "ag",    // Antigua and Barbuda
  "1284": "vg",    // British Virgin Islands
  "1340": "vi",    // U.S. Virgin Islands
  "1441": "bm",    // Bermuda
  "1473": "gd",    // Grenada
  "1649": "tc",    // Turks and Caicos
  "1664": "ms",    // Montserrat
  "1670": "mp",    // Northern Mariana Islands
  "1684": "as",    // American Samoa
  "1758": "lc",    // Saint Lucia
  "1767": "dm",    // Dominica
  "1784": "sx",    // Saint Vincent & the Grenadines
  "1809": "do",    // Dominican Republic
  "1829": "do",    // (overlays)
  "1849": "do",
  "20": "eg",      // Egypt
  "27": "za",      // South Africa
  "30": "gr",      // Greece
  "31": "nl",      // Netherlands
  "32": "be",      // Belgium
  "33": "fr",      // France
  "34": "es",      // Spain
  "36": "hu",      // Hungary
  "39": "it",      // Italy
  "40": "ro",      // Romania
  "41": "ch",      // Switzerland
  "43": "at",      // Austria
  "44": "gb",      // UK (also many territories)
  "45": "dk",      // Denmark
  "46": "se",      // Sweden
  "47": "no",      // Norway
  "48": "pl",      // Poland
  "49": "de",      // Germany
  "51": "pe",      // Peru
  "52": "mx",      // Mexico
  "53": "cu",      // Cuba
  "54": "ar",      // Argentina
  "55": "br",      // Brazil
  "56": "cl",      // Chile
  "57": "co",      // Colombia
  "58": "ve",      // Venezuela
  "60": "my",      // Malaysia
  "61": "au",      // Australia
  "62": "id",      // Indonesia
  "63": "ph",      // Philippines
  "64": "nz",      // New Zealand
  "65": "sg",      // Singapore
  "66": "th",      // Thailand
  "81": "jp",      // Japan
  "82": "kr",      // South Korea
  "84": "vn",      // Vietnam
  "86": "cn",      // China
  "90": "tr",      // Turkey
  "91": "in",      // India
  "92": "pk",      // Pakistan
  "93": "af",      // Afghanistan
  "94": "lk",      // Sri Lanka
  "95": "mm",      // Myanmar
  "98": "ir",      // Iran
  "211": "ss",     // South Sudan
  "212": "ma",     // Morocco
  "213": "dz",     // Algeria
  "216": "tn",     // Tunisia
  "218": "ly",     // Libya
  "220": "gm",     // Gambia
  "221": "sn",     // Senegal
  "222": "mr",     // Mauritania
  "223": "ml",     // Mali
  "224": "gn",     // Guinea
  "225": "ci",     // Ivory Coast
  "226": "bf",     // Burkina Faso
  "227": "ne",     // Niger
  "228": "tg",     // Togo
  "229": "bj",     // Benin
  "230": "mu",     // Mauritius
  "231": "lr",     // Liberia
  "232": "sl",     // Sierra Leone
  "233": "gh",     // Ghana
  "234": "ng",     // Nigeria
  "235": "td",     // Chad
  "236": "cf",     // Central African Republic
  "237": "cm",     // Cameroon
  "238": "cv",     // Cape Verde
  "239": "st",     // Sao Tome & Principe
  "240": "gq",     // Equatorial Guinea
  "241": "ga",     // Gabon
  "242": "cg",     // Republic of the Congo
  "243": "cd",     // DR Congo
  "244": "ao",     // Angola
  "245": "gw",     // Guinea-Bissau
  "246": "io",     // British Indian Ocean Territory
  "247": "ac",     // Ascension Island
  "248": "sc",     // Seychelles
  "249": "sd",     // Sudan
  "250": "rw",     // Rwanda
  "251": "et",     // Ethiopia
  "252": "so",     // Somalia
  "253": "dj",     // Djibouti
  "254": "ke",     // Kenya
  "255": "tz",     // Tanzania
  "256": "ug",     // Uganda
  "257": "bi",     // Burundi
  "258": "mz",     // Mozambique
  "260": "zm",     // Zambia
  "261": "mg",     // Madagascar
  "262": "re",     // Reunion/Mayotte
  "263": "zw",     // Zimbabwe
  "264": "na",     // Namibia
  "265": "mw",     // Malawi
  "266": "ls",     // Lesotho
  "267": "bw",     // Botswana
  "268": "sz",     // Eswatini
  "269": "km",     // Comoros
  "350": "gi",     // Gibraltar
  "351": "pt",     // Portugal
  "352": "lu",     // Luxembourg
  "353": "ie",     // Ireland
  "354": "is",     // Iceland
  "355": "al",     // Albania
  "356": "mt",     // Malta
  "357": "cy",     // Cyprus
  "358": "fi",     // Finland
  "359": "bg",     // Bulgaria
  "370": "lt",     // Lithuania
  "371": "lv",     // Latvia
  "372": "ee",     // Estonia
  "373": "md",     // Moldova
  "374": "am",     // Armenia
  "375": "by",     // Belarus
  "376": "ad",     // Andorra
  "377": "mc",     // Monaco
  "378": "sm",     // San Marino
  "379": "va",     // Vatican City
  "380": "ua",     // Ukraine
  "381": "rs",     // Serbia
  "382": "me",     // Montenegro
  "383": "xk",     // Kosovo (partial recognition)
  "385": "hr",     // Croatia
  "386": "si",     // Slovenia
  "387": "ba",     // Bosnia & Herzegovina
  "389": "mk",     // North Macedonia
  "420": "cz",     // Czech Republic
  "421": "sk",     // Slovakia
  "422": "li",     // Liechtenstein
  "423": "li",     // Liechtenstein alt
  "428": "pl",     // Poland alt
  "430": "at",     // Austria alt
  "431": "de",     // Germany alt
  "432": "hu",     // Hungary alt
  "434": "ro",     // Romania alt
  "436": "rs",     // Serbia alt
  "438": "it",     // Italy alt
  "440": "jp",     // Japan alt
  "441": "gb",     // UK alt
  "442": "gb",     // …
  "447": "gb",
  "448": "gb",
  "450": "kp",     // North Korea
  "451": "jp",     // Japan alt
  "452": "kr",     // South Korea alt
  "454": "hk",     // Hong Kong
  "455": "mo",     // Macau
  "456": "kh",     // Cambodia
  "457": "la",     // Laos
  "458": "id",     // Indonesia alt
  "459": "bn",     // Brunei
  "460": "ru",     // Russia alt
  "461": "ru",
  "462": "ua",     // Ukraine alt
  "463": "by",     // Belarus alt
  "464": "pl",     // Poland alt
  "465": "lv",     // Latvia alt
  "466": "ee",     // Estonia alt
  "467": "fi",     // Finland alt
  "468": "lt",     // Lithuania alt
  "469": "tj",     // Tajikistan (approx)
  "477": "ge",     // Georgia (approx)
  "478": "mt",     // Malta alt
  "479": "cy",     // Cyprus alt
  "500": "fk",     // Falkland Islands
  "501": "bz",     // Belize
  "502": "gt",     // Guatemala
  "503": "sv",     // El Salvador
  "504": "hn",     // Honduras
  "505": "ni",     // Nicaragua
  "506": "cr",     // Costa Rica
  "507": "pa",     // Panama
  "508": "pm",     // St. Pierre & Miquelon
  "509": "ht",     // Haiti
  "510": "gf",     // French Guiana
  "511": "pe",     // Peru alt
  "512": "bo",     // Bolivia
  "513": "ec",     // Ecuador
  "514": "mq",     // Martinique
  "515": "gy",     // Guyana
  "516": "sr",     // Suriname
  "517": "uy",     // Uruguay
  "518": "pa",     // Panama alt
  "519": "ag",     // Antigua alt
  "520": "tc",     // Turks & Caicos alt
  "521": "bb",     // Barbados alt
  "522": "dm",     // Dominica alt
  "523": "lc",     // St Lucia alt
  "525": "vc",     // St Vincent & Grenadines alt
  "526": "gd",     // Grenada alt
  "527": "jm",     // Jamaica
  "528": "bs",     // Bahamas alt
  "529": "tc",     // Turks & Caicos alt
  "530": "ky",     // Cayman Islands
  "531": "pr",     // Puerto Rico
  "532": "vi",     // U.S. Virgin Islands alt
  "533": "cu"      // … and so on
};






const NBA_Correlated_Market = {
  // playerAssist
  23720: [
    {
      name: 'Player Points + Assists',
      id: '23733'
    },
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    },
    {
      name: 'Player Rebounds + Assists',
      id: '23744'
    }
  ],
  // Player Points
  23726: [
    {
      name: 'Player Points + Assists',
      id: '23733'
    },
    {
      name: 'Player Points + Rebounds',
      id: '23735'
    },
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    },
    {
      name: 'Player Points + Blocks',
      id: '24630'
    },
    {
      name: 'Player Points + Rebounds + Blocks',
      id: '24631'
    }
  ],
  // Player Points + Assists
  23733: [
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    }
  ],
  // Player Points + Rebounds
  23735: [
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    }
  ],
  // Player Rebounds
  23739: [
    {
      name: 'Player Rebounds + Assists',
      id: '23744'
    },
    {
      name: 'Player Points + Rebounds + Blocks',
      id: '24631'
    }
  ],
  // Player Steals
  24176: [
    {
      name: 'Player Steals + Blocks',
      id: '23850'
    }
  ],
  // Player Blocks
  24177: [
    {
      name: 'Player Steals + Blocks',
      id: '23850'
    },
    {
      name: 'Player Points + Blocks',
      id: '24630'
    },
    {
      name: 'Player Points + Rebounds + Blocks',
      id: '24631'
    }
  ]
}
const NBA1H_Correlated_Market = {
  // 1st Half Player Points
  23805: [
    {
      name: '1st Half Player Points + Rebounds + Assists',
      id: '23806'
    }

  ]
}
const NCAAF_Correlated_Market = {
  // Player Receiving Yards
  23893: [
    {
      name: 'Player Rushing + Receiving Yards',
      id: '23895'
    }

  ],
  // Player Rushing Yards
  23896: [
    {
      name: 'Player Rushing + Receiving Yards',
      id: '23895'
    },
    {
      name: 'Player Passing + Rushing Yards',
      id: '23906'
    }

  ],
  // Player Passing Yards
  23892: [
    {
      name: 'Player Passing + Rushing Yards',
      id: '23906'
    }

  ]
}
const NCAA_Correlated_Market = {
  // Player Assists
  23720: [
    {
      name: 'Player Points + Assists',
      id: '23733'
    },
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    },
    {
      name: 'Player Rebounds + Assists',
      id: '23744'
    }

  ],
  // Player Points
  23726: [
    {
      name: 'Player Points + Assists',
      id: '23733'
    },
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    },
    {
      name: 'Player Points + Rebounds',
      id: '23735'
    }

  ],
  // Player Points + Assists
  23733: [
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    }
  ],
  // Player Rebounds
  23739: [
    {
      name: 'Player Rebounds + Assists',
      id: '23744'
    },
    {
      name: 'Player Points + Rebounds',
      id: '23735'
    },
    {
      name: 'Player Points + Rebounds + Assists',
      id: '23738'
    }
  ]

}
const NFL_Correlated_Market = {
  // Player Receiving Yards
  23893: [
    {
      name: 'Player Rushing + Receiving Yards',
      id: '23895'
    }

  ],
  // Player Rushing Yards
  23896: [
    {
      name: 'Player Rushing + Receiving Yards',
      id: '23895'
    },
    {
      name: 'Player Passing + Rushing Yards',
      id: '23906'
    }

  ],
  // Player Passing Yards
  23892: [
    {
      name: 'Player Passing + Rushing Yards',
      id: '23906'
    }

  ]
}
const NFL1Q_Correlated_Market = {
  // 1st Quarter Player Rushing Yards
  24144: [
    {
      name: '1st Quarter Player Rushing + Receiving Yards',
      id: '24617'
    }

  ],
  // 1st Quarter Player Receiving Yards
  24143: [
    {
      name: '1st Quarter Player Rushing + Receiving Yards',
      id: '24617'
    }

  ]
}



export const LEAGUE_ID = {
  NBA: 1,
  NFL: 2,
  NCAA: 3,
  NHL: 4,
  EPL: 5,
  NCAAF: 6,
  NFL1H: 7,
  NFL1Q: 8,
  NCAAF1H: 9,
  NCAAF1Q: 10,
  NBA1Q: 11,
  NBA1H: 12,
  MMA: 13,
  UEFA: 14
}
export const Combine_Correlated_Market = {
  [LEAGUE_ID?.NBA]: NBA_Correlated_Market,
  [LEAGUE_ID?.NBA1H]: NBA1H_Correlated_Market,
  [LEAGUE_ID?.NCAAF]: NCAAF_Correlated_Market,
  [LEAGUE_ID?.NCAA]: NCAA_Correlated_Market,
  [LEAGUE_ID?.NFL]: NFL_Correlated_Market,
  [LEAGUE_ID?.NFL1Q]: NFL1Q_Correlated_Market

}