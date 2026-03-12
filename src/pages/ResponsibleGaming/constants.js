const LIMITS_TABS = [
    { key: "entryAmount", label: "Entry Amount" },
    { key: "numberOfEntries", label: "Number Of Entries" },
    { key: "depositLimits", label: "Deposit Limits" },
];

const LIMITS_FIELD_CONFIG = {
    entryAmount: {
        type: "text",
        saveHandler: "onSaveBet",
        loading: "isBetLoading",
        fields: [
            { key: "daily", label: "Total daily entry amount limit:" },
            { key: "weekly", label: "Total weekly entry amount limit:" },
            { key: "monthly", label: "Total monthly entry amount limit:" },
        ],
    },
    numberOfEntries: {
        type: "number",
        saveHandler: "onSaveEntry",
        loading: "isEntryLoading",
        fields: [
            { key: "daily", label: "Total daily entry count limit:" },
            { key: "weekly", label: "Total weekly entry count limit:" },
            { key: "monthly", label: "Total monthly entry count limit:" },
        ],
    },
    depositLimits: {
        type: "text",
        saveHandler: "onSaveDeposit",
        loading: "isDepositLoading",
        fields: [
            { key: "daily", label: "Total daily deposit amount limit:" },
            { key: "weekly", label: "Total weekly deposit amount limit:" },
            { key: "monthly", label: "Total monthly deposit amount limit:" },
        ],
    },
};



const FAQ_DATA = [
    {
        question: "How will I be matched into a group?",
        content: [
            "After you submit your lineup, you'll get matched into a group with other PrizePicks members. To ensure fairness, every member in a group will have the same number of picks in their lineups.",
            "We'll also match you based on your Experience Level: Rookies will play with other Rookies, while All-Stars and Superstars will play together."
        ]
    },
    {
        question: "Why hasn't my group been filled yet?",
        content: [
            "Groups are prioritized to be filled based on the time they were initially formed, on a first-come first-served basis. If your group hasn't started yet, wait patiently while the groups in front of you fill up."
        ]
    },
    {
        question: "What are Experience Levels?",
        content: [
            "Experience levels are a way to track your progress with PrizePicks. Depending on how many lineups you've created and prizes you've won over your entire experience with PrizePicks, you'll be placed into the Rookie, All-Star, or Superstar level.",
            "Rookies show up on the leaderboard with a 1-star badge, All-Stars with a 2-star badge, and Superstars with a 3-star badge."
        ]
    },
    {
        question: "How does the scoring in a group work?",
        content: [
            "Each lineup is scored based on the results of their picks. In each group, the member(s) with the highest scores win prizes. If multiple members tie for 1st place, payouts will be adjusted based on the total number of winners."
        ],
        list: [
            "Each correct standard pick will earn 1 point. A standard pick is a pick that is not a Demon or a Goblin.",
            "Each correct Demon pick is worth 1.05 points. These are worth more than standard picks because Demons are more difficult to hit.",
            "Each correct Goblin pick is worth 0.95 points. These are worth less than standard picks because Goblins are easier to hit.",
            "Projections that are marked as a Tie or a DNP will earn 0.5 points.",
            "Reboots and incorrect picks do not earn any points."
        ]
    },
    {
        question: "What happens if my lineup has a DNP, Reboot, or Tied Projection?",
        content: [
            "DNPs, Reboots, and Tied Projections will not count as incorrect picks, but they will revert your lineup and perfect lineup payout multiplier by one tier.",
            "To see how lineups revert due to DNPs and Reboots, see below:"
        ],
        list: [
            "6-Pick → 5-Pick",
            "5-Pick → 4-Pick",
            "4-Pick → 3-Pick",
            "3-Pick → 2-Pick",
            "2-Pick → Refund, not eligible for payout"
        ],
        extraContent: [
            "For Tied Projections, see below:"
        ],
        extraList: [
            "6-Pick → 5-Pick",
            "5-Pick → 4-Pick",
            "4-Pick → 3-Pick",
            "3-Pick → 2-Pick",
            "2-Pick with 1 correct pick and 1 tie → 1.5X payout",
            "2-Pick with 1 losing pick and 1 tie → Loss, not eligible for payout"
        ]
    },
    {
        question: "What are the standard payout multipliers?",
        sections: [
            {
                title: "Power Play:",
                list: [
                    "6/6 correct picks = 37.5x your entry fee",
                    "5/5 correct picks = 20x your entry fee",
                    "4/4 correct picks = 10x your entry fee",
                    "3/3 correct picks = 6x your entry fee",
                    "2/2 correct picks = 3x your entry fee"
                ]
            },
            {
                title: "Flex Play:",
                list: [
                    "6/6 correct picks = 25x your entry fee",
                    "5/6 correct picks = 2x your entry fee",
                    "4/6 correct picks = 0.4x your entry fee",
                    "5/5 correct picks = 10x your entry fee",
                    "4/5 correct picks = 2x your entry fee",
                    "3/5 correct picks = 0.4x your entry fee",
                    "4/4 correct picks = 6x your entry fee",
                    "3/4 correct picks = 1.5x your entry fee",
                    "3/3 correct picks = 3x your entry fee",
                    "2/3 correct picks = 1x your entry fee"
                ]
            }
        ]
    },
    {
        question: "What happens if I have the highest score in my group?",
        content: [
            "The highest score in your group will win the payout associated with the number of picks in the lineup. For example, if you've selected a 4-pick lineup and have the highest score in your group, you'll win 10x your entry fee."
        ]
    },
    {
        question: "What happens if there are ties for highest score in my group?",
        content: [
            "If you tie with one or more other players, the payout you receive will be equal to your individual payout divided by the total number of winners.",
            "For example, if you've selected a 4-pick $20 lineup, have a score of 3.0 points, and are tied with one other member in your group for 1st place, you'll win $200 / 2 = $100. If you are tied with two other members, you'll win $200 / 3 = $66.66."
        ]
    },
    {
        question: "What happens if I get a perfect lineup?",
        content: [
            "If your lineup selections are correct across the board, you'll always win your full payout without having to split with other winners!"
        ]
    },
    {
        question: "What happens if more than one member has a perfect lineup?",
        content: [
            "All members who have at least 2 correct picks and NO incorrect picks will receive a payout based on the number of correct picks. Multiple members in a group can earn a perfect lineup payout."
        ]
    },
    {
        question: "What if I have a perfect lineup, but another member in my group has more points?",
        content: [
            "A perfect lineup always earns the full payout based on the number of correct picks. Even if other members in your group have more points, your perfect lineup will pay you out."
        ]
    }
];



export {
    LIMITS_FIELD_CONFIG, LIMITS_TABS,
    FAQ_DATA
}



