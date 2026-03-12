import { getRequest } from "./axios";
import { API_NAMESPACE } from "./networkUtils";

const { VITE_APP_API_URL } = import.meta.env;

const getAllProducts = (payload) =>
  getRequest(`${VITE_APP_API_URL}/products`, payload);

const getUserService = (payload) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/get-user`, payload);

const verifyEmailService = (payload) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/verify-email`, payload);

const getCountries = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/get-countries`);

const getSiteInfoService = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/get-settings`, data);


const getStates = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/get-states`, data);

const getCmsPages = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/get-pages`, data);



const getCmsPage = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/get-page`, data);


const getNotifications = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/common/user-notification`, data);




const fetchDocumentLabels = () =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/document/get-document-labels`
  );

const fetchUserDocuments = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/document/get-documents`);

const fetchTournament = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/tournament`);

const fetchLineupConfiguration = () =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineup-configuration`
  );

const fetchLineupConfig = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups`, data);

const fetchLiveChatsService = (id, page = 1, perPage = 15) =>
  // getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/live-chat/get-chat?chatGroupId=${id}`)
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/live-chat/get-chat?chatLeagueId=${id}&page=${page}&perPage=${perPage}`
  );

const fetchLeagues = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/leagues`);

const fetchMarketsForLeagues = (id) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/markets?leagueId=${id}`
  );

const fetchMatchPlayers = (params) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/player-odds`, params);

const fetchMatchPlayerById = (params) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/player-stats-details`,
    params
  );

const getChatGroupId = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/live-chat/get-chat-group`);

// const getMyProfileStats = (userId) => {
//   const url = `${VITE_APP_API_URL}${API_NAMESPACE}/user/dashboard-stats` +
//               (userId ? `?userId=${userId}` : '');
//   return getRequest(url);
// };

const getMyProfileStats = (userId) => {
  const base = `${VITE_APP_API_URL}${API_NAMESPACE}`;

  const url = userId
    ? `${base}/user/public-user-stats?userId=${userId}`
    : `${base}/user/dashboard-stats`;

  return getRequest(url);
};

const getGameMatches = (id, params) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/matches?leagueId=${id}`,
    params
  );

const fetchPickempayout = () =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/pickem-payouts`);

const getTransactionsService = (params) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/user/get-lineup-transactions`,
    params
  );

const getRefferedUsers = (params) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/referred-users`, params);

const getResposibleGambling = () =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/responsible-gambling/get-limits`
  );

const getMyTransactions = (params) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/user/get-transactions`,
    params
  );

const fetchLineupDetail = (id) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups-detail?lineUpId=${id}`
  );

const fetchLeaderBoard = (id) =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups-leaderboard?lineUpId=${id}`
  );


const fetchUpcomingMatches = () =>
  getRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/upcoming-live-matches`
  );




  const getSupportQueries = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/get-ticket`, data);


   const getSupportQueryDetails = (data) =>
  getRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/get-ticket-details`, data);




export {
  getAllProducts,
  getUserService,
  verifyEmailService,
  getCountries,
  // resendMailService,
  getSiteInfoService,
  fetchDocumentLabels,
  fetchUserDocuments,
  fetchTournament,
  fetchLineupConfiguration,
  fetchLiveChatsService,
  getChatGroupId,
  fetchLeagues,
  fetchMarketsForLeagues,
  fetchMatchPlayers,
  getGameMatches,
  fetchPickempayout,
  fetchLineupConfig,
  getTransactionsService,
  getRefferedUsers,
  getResposibleGambling,
  getMyTransactions,
  fetchMatchPlayerById,
  fetchLineupDetail,
  getMyProfileStats,
  fetchLeaderBoard,
  fetchUpcomingMatches,
  getStates,
  getCmsPages,
  getCmsPage,
  getNotifications,
  getSupportQueries,
  getSupportQueryDetails
};
