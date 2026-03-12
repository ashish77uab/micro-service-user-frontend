import { putRequest } from "./axios";
import { API_NAMESPACE } from "./networkUtils";
const { VITE_APP_API_URL } = import.meta.env;

const userProfileUpdate = (data) =>
  putRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/update`, data);

const userPasswordUpdate = (data) =>
  putRequest(`${VITE_APP_API_URL}${API_NAMESPACE}/user/update-password`, data);

export { userProfileUpdate, userPasswordUpdate };
