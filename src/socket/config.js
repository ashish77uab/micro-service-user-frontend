
const { VITE_APP_SOCKET_URL } = import.meta.env;

const Config = {
  Socket_URL: `${VITE_APP_SOCKET_URL}user-chat`
};
export default Config;

export const PER_PAGE = 10;

export const SOCKET_URLS = {
  public: 'public',
  private: 'private',
  live: 'live/score',
  odds: 'update/odds',
  matchStats: 'match-stats'
};

export const SOCKET_EVENTS = {
  WALLET: "wallet",
  LIVE_POINTS: "player-scores-updated",
  LIVE_LEADERBOARD: 'leaderboard-updated',
  SCORE: "score",
  UPDATE_ODDS: "update_odds",
  MATCH_STATS: 'match-stats',
  EARLY_PAYOUT: 'early-payout',
  NOTIFICATIONS: 'notification',
  DISPUTE: "dispute",
};