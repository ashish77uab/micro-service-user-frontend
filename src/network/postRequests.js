import { postRequest } from "./axios";
import { API_NAMESPACE } from "./networkUtils";
const { VITE_APP_API_URL } = import.meta.env;
// "http://103.189.172.184:8004/"

const signupService = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/signup`, data);

const loginService = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/login`, data);

const logoutService = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/logout`, data);

const forgotPasswordService = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/forgot-password`, data);

const resetPasswordService = (data) =>
  postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/user/verify-forgot-password`,
    data
  );
const resendMailService = (payload) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/resend-mail`, payload);

const uploadDocument = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/document/upload`, data, {
    "Content-Type": "multipart/form-data",
  });

const uploadProfilePic = (data) =>
  postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/user/upload-profile-image`,
    data,
    {
      "Content-Type": "multipart/form-data",
    }
  );
const createLineUp = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups`, data);

const updateGamblingDataService = (data) =>
  postRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/responsible-gambling/update-limit`, data);

const lineupsPostStructure = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups-payout-structure`,
    data
  );
};


const enableEarlyPayoutService = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/fantasy/lineups-early-payout`,
    data
  );
};



const readNotification = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/common/notification/read`,
    data
  );
};


const deleteNotification = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/common/notification/delete`,
    data
  );
};



const createQueryTicket = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/raise-ticket`,
    data,
    {
      "Content-Type": "multipart/form-data",
    }
  );
};



const createQueryMessage = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/create-message`,
    data,
    {
      "Content-Type": "multipart/form-data",
    }
  );
};


const updateMessageRead = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/update-read`,
    data,
  );
};


const updateQueryStatus = async (data) => {
  return postRequest(
    `${VITE_APP_API_URL}${API_NAMESPACE}/crm/dispute-management/update-status`,
    data,
  );
};



//crm/dispute-management/raise-ticket

//crm/dispute-management/create-message

// / /crm/dispute-management/update-status

export {
  signupService,
  loginService,
  logoutService,
  forgotPasswordService,
  resendMailService,
  resetPasswordService,
  uploadDocument,
  uploadProfilePic,
  createLineUp,
  updateGamblingDataService,
  lineupsPostStructure,
  enableEarlyPayoutService,
  readNotification,
  deleteNotification,
  createQueryTicket,
  createQueryMessage,
  updateMessageRead,
  updateQueryStatus
};
