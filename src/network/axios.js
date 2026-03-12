// import axios from 'axios';
// // import { redirect } from 'react-router-dom';
// import { getAccessToken, removeLoginToken } from './storageUtils';
// import { MESSAGES, METHODS, filterEmptyPayload } from './networkUtils';
// import toast from 'react-hot-toast';
// // import qs from 'qs'
// const axiosInstance = axios.create();
// const shownErrors = new Set();

// export const setupInterceptors = () => {
//   axiosInstance.interceptors.response.use(
//     (res) => res,
//     (error) => {
//       const { status } = error.response;
//       if (status === 401 || status === 403) {
//         removeLoginToken();
//         // redirect('/login');
//        setTimeout(()=>{
//           window.location.href = "/?type=login"
//        },200)
//       }
//       if (status === 500) {
//         return Promise.reject(error);
//       }
//       const errorCode =
//         error.response?.data?.errors[0]?.name ||
//         error.response?.data?.errors[0]?.description ||
//         error.response?.data?.errors[0]?.fields?.description ||
//         error.response?.data?.errors[0]?.description?.name;

//       // if (typeof errorCode === 'string') {
//       //   toast.error(MESSAGES[errorCode] ? MESSAGES[errorCode] : errorCode);
//       // }
//       if (typeof errorCode === 'string' && !shownErrors.has(errorCode)) {
//         toast.error(MESSAGES[errorCode] || errorCode);
//         shownErrors.add(errorCode);
//         setTimeout(() => shownErrors.delete(errorCode), 3000);
//       }
//       return Promise.reject(error);
//     }
//   );
// };

// const makeRequest = async (
//   url,
//   method,
//   data = {},
//   config = {},
//   params = {}
// ) => {
//   const headers = {
//     ...config,
//   };

//   if (getAccessToken()) {
//     headers.Authorization = `AccessToken=${getAccessToken()}`;
//   }
//   return axiosInstance({
//     url,
//     method,
//     data: filterEmptyPayload(data),
//     headers,
//     params: filterEmptyPayload(params),
//   });
// };

// const getRequest = (url, params) =>
//   makeRequest(url, METHODS.get, {}, {}, params);

// const postRequest = (url, data, config) =>
//   makeRequest(url, METHODS.post, data, config);

// const putRequest = (url, data, config) =>
//   makeRequest(url, METHODS.put, data, config);

// const deleteRequest = (url, data) => makeRequest(url, METHODS.delete, data);

// export { getRequest, postRequest, putRequest, deleteRequest };
/* eslint-disable no-debugger */
import axios from "axios";
import { getAccessToken, removeLoginToken } from "./storageUtils";
import { MESSAGES, METHODS, filterEmptyPayload } from "./networkUtils";
import toast from "react-hot-toast";

const axiosInstance = axios.create();

export const setupInterceptors = () => {
  axiosInstance.interceptors.response.use(
    (res) => res,
    (error) => {
      const { status } = error.response;
      if (status === 401 || status === 403) {
        toast.error("Session Expired!");
        removeLoginToken();
        window.location.href = "/?type=login";
      }
      const apiError = error.response?.data?.errors?.[0];
      const errorCode =
        apiError?.fields?.[0] ||
        apiError?.description ||
        apiError?.description?.name ||
        apiError?.name;

      if (status === 500) {
        toast.error(MESSAGES[errorCode] ? MESSAGES[errorCode] : errorCode);
        return Promise.reject(error);
      }
      if (typeof errorCode === "string") {
        toast.error(MESSAGES[errorCode] ? MESSAGES[errorCode] : errorCode);
      }
      return Promise.reject(error);
    }
  );
};

const makeRequest = async (
  url,
  method,
  data = {},
  config = {},
  params = {}
) => {
  const headers = {
    ...config,
  };

  if (getAccessToken()) {
    headers.Authorization = `AccessToken=${getAccessToken()}`;
  }

  return axiosInstance({
    url,
    method,
    data: filterEmptyPayload(data),
    headers,
    params: filterEmptyPayload(params),
  });
};

const getRequest = (url, params) =>
  makeRequest(url, METHODS.get, {}, {}, params);

const postRequest = (url, data, config) =>
  makeRequest(url, METHODS.post, data, config);

const putRequest = (url, data, config) =>
  makeRequest(url, METHODS.put, data, config);

const deleteRequest = (url, data) => makeRequest(url, METHODS.delete, data);

export { getRequest, postRequest, putRequest, deleteRequest };
