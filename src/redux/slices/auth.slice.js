/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
import {
  getAccessToken,
  getLocalLanguage,
  setLocalLanguage,
} from "../../network/storageUtils";
import { LANGUAGES } from "../../constants";
import {
  userSignUp,
  userLogin,
  getUserInfo,
  userLogout,
  forgotPassword,
  resetPassword,
  updateProfile,
  updatePassword,
  getDocumentLabels,
  getUserDocuments,
  uploadKycDocument,
  verifyEmail,
  uploadProfile,
  getUserNotifications,
  readNotificationThunk,
  deleteNotificationThunk,
  getSupportQueriesThunk,
  createSupportQueryThunk,
  getSupportQueryDetailsThunk,
  createSupportMessageThunk
} from "../thunk/auth.thunk";

const defaultAuthState = {
  isLoggedIn: !!getAccessToken() || false,
  loginLoading: false,
  loginError: null,
  signupLoading: false,
  signupError: null,
  userDataLoading: false,
  forgotPasswordLoading: false,
  forgotPasswordSuccess: false,
  forgotPasswordError: false,
  resendMailLoading: false,
  resendMailSuccess: false,
  resendmailError: false,
  resetPasswordLoading: false,
  resetPasswordSuccess: false,
  resetPasswordError: false,
  userData: null,
  userDataError: null,
  language: getLocalLanguage() || LANGUAGES[0].languageCode,
  updatePrfileError: null,
  updatePrfileLoading: false,
  updatePrfileData: null,
  updatePasswordError: null,
  updatePasswordLoading: false,
  updatePasswordData: null,
  documentLablesLoading: false,
  documentLablesData: [],
  documentLablesError: null,
  userDocumentsLoading: false,
  userDocumentsData: [],
  userDocumentsError: null,
  uploadDocumentLoading: false,
  uploadDocumentData: null,
  uploadDocumentError: null,
  uploadProfilePicLoading: false,
  uploadProfilePicError: null,
  uploadProfilePicData: null,
  referCode: null,



  notifications: { notification: [] },
  notificationsLoading: false,
  notificationsError: null,



  supportQueryLoading: false,
  supportQueryData: null,
  supportQueryError: null,



  createSupportLoading: false,
  createSupportSuccess: null,
  createSupportError: null,



  queryDetailsData: null,
  queryThreadMessages: [],
  queryDetailsLoading: false,
  queryDetailsError: null,

  reOpenedQuery: null,




  createQueryMessageLoading: false,
  createQueryMessageError: null,
  createQueryMessageSuccess: null,






};

const authSlice = createSlice({
  name: "authSlice",
  initialState: defaultAuthState,
  reducers: {
    handleLanguageChange: (state, { payload } = {}) => {
      setLocalLanguage(payload);
      state.language = payload;
    },
    setUserSession: (state, { payload } = {}) => {
      state.isLoggedIn = payload;
    },
    updateWalletBalance: (state, { payload }) => {
      if (state.userData) {
        // Ensure it's an array
        state.userData.wallets = Array.isArray(payload) ? payload : [payload];
      }
    },
    appendMessages: (state, { payload }) => {

      state.queryThreadMessages = [...(state.queryThreadMessages ?? []), payload]
    },


    prependNotification: (state, action) => {
      const exists = state.notifications?.notification?.find(
        n => n.id === action.payload.id
      );

      if (!exists) {
        state.notifications?.notification?.unshift(action.payload);
      }
    },


    reopenQuery: (state, action) => {
      state.reOpenedQuery = action?.payload;
    }

  },

  extraReducers: (builder) => {
    builder
      .addCase(userSignUp.pending, (state) => {
        state.signupLoading = true;
      })
      .addCase(userSignUp.fulfilled, (state, { payload } = {}) => {
        state.userData = payload;
        state.signupLoading = false;
      })
      .addCase(userSignUp.rejected, (state, { payload } = {}) => {
        state.signupLoading = false;
        state.signupError = payload;
      })
      .addCase(userLogin.pending, (state, action) => {
        state.loginLoading = true;
      })
      .addCase(userLogin.fulfilled, (state, { payload } = {}) => {
        state.userData = payload;
        state.loginLoading = false;
      })
      .addCase(userLogin.rejected, (state, { payload } = {}) => {
        state.loginLoading = false;
        state.loginError = payload;
      })
      .addCase(getUserInfo.fulfilled, (state, { payload } = {}) => {
        state.referCode = payload.referralCode
        state.userData = payload.user;
      })
      .addCase(userLogout.fulfilled, (state) => {
        state.loginData = null;
        state.userData = null;
        state.isLoggedIn = false;
      })



      .addCase(forgotPassword.pending, (state) => {
        state.forgotPasswordLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state, { payload } = {}) => {
        state.forgotPasswordSuccess = payload;
        state.forgotPasswordLoading = false;
      })
      .addCase(forgotPassword.rejected, (state, { payload } = {}) => {
        state.forgotPasswordLoading = false;
        state.forgotPasswordError = payload;
      })


      .addCase(verifyEmail.pending, (state) => {
        state.resendMailLoading = true;
      })
      .addCase(verifyEmail.fulfilled, (state, { payload } = {}) => {
        state.forgotPasswordSuccess = payload;
        state.resendMailSuccess = false;
      })
      .addCase(verifyEmail.rejected, (state, { payload } = {}) => {
        state.resendmailError = false;
        state.forgotPasswordError = payload;
      })
      .addCase(resetPassword.pending, (state) => {
        state.resetPasswordLoading = true;
      })
      .addCase(resetPassword.fulfilled, (state, { payload } = {}) => {
        state.resetPasswordSuccess = payload;
        state.resetPasswordLoading = false;
      })
      .addCase(resetPassword.rejected, (state, { payload } = {}) => {
        state.resetPasswordLoading = false;
        state.resetPasswordError = payload;
      })
      .addCase(updateProfile.pending, (state) => {
        state.updatePrfileLoading = true;
      })
      .addCase(updateProfile.fulfilled, (state, { payload } = {}) => {
        state.updatePrfileData = payload;
        state.updatePrfileLoading = false;
      })
      .addCase(updateProfile.rejected, (state, { payload } = {}) => {
        state.updatePrfileLoading = false;
        state.updatePrfileError = payload;
      })
      .addCase(updatePassword.pending, (state) => {
        state.updatePasswordLoading = true;
      })
      .addCase(updatePassword.fulfilled, (state, { payload } = {}) => {
        state.updatePasswordData = payload;
        state.updatePasswordLoading = false;
      })
      .addCase(updatePassword.rejected, (state, { payload } = {}) => {
        state.updatePasswordLoading = false;
        state.updatePasswordError = payload;
      })


      .addCase(getDocumentLabels.pending, (state) => {
        state.documentLablesLoading = true;
      })
      .addCase(getDocumentLabels.fulfilled, (state, { payload } = {}) => {
        state.documentLablesData = payload;
        state.documentLablesLoading = false;
      })
      .addCase(getDocumentLabels.rejected, (state, { payload } = {}) => {
        state.documentLablesLoading = false;
        state.documentLablesError = payload;
      })



      .addCase(getUserDocuments.pending, (state) => {
        state.userDocumentsLoading = true;
      })
      .addCase(getUserDocuments.fulfilled, (state, { payload } = {}) => {
        state.userDocumentsData = payload;
        state.userDocumentsLoading = false;
      })
      .addCase(getUserDocuments.rejected, (state, { payload } = {}) => {
        state.userDocumentsLoading = false;
        state.userDocumentsError = payload;
      })
      .addCase(uploadKycDocument.pending, (state) => {
        state.uploadDocumentLoading = true;
      })
      .addCase(uploadKycDocument.fulfilled, (state, { payload } = {}) => {
        state.uploadDocumentData = payload;
        state.uploadDocumentLoading = false;
      })
      .addCase(uploadKycDocument.rejected, (state, { payload } = {}) => {
        state.uploadDocumentLoading = false;
        state.uploadDocumentError = payload;
      })
      .addCase(uploadProfile.pending, (state) => {
        state.uploadProfilePicLoading = true;
      })
      .addCase(uploadProfile.fulfilled, (state, { payload } = {}) => {
        state.uploadProfilePicData = payload;
        state.uploadProfilePicLoading = false;
      })
      .addCase(uploadProfile.rejected, (state, { payload } = {}) => {
        state.uploadProfilePicLoading = false;
        state.uploadProfilePicError = payload;
      })




      .addCase(getUserNotifications.pending, (state) => {
        state.notificationsLoading = true;
      })
      .addCase(getUserNotifications.fulfilled, (state, { payload } = {}) => {

        const { page, notification, totalPages } = payload;

        if (Number(page) === 1) {
          state.notifications = payload;
        } else {

          const existingIds = new Set(state.notifications?.notification?.map(n => n.id));


          const newData = notification.filter(n => !existingIds.has(n.id));
          console.log(existingIds, newData, 'auth slice');

          state.notifications.notification = [...state.notifications.notification, ...notification];

          state.notifications.totalPages = totalPages;
          state.notifications.page = page;
        }

        state.notificationsLoading = false;
      })
      .addCase(getUserNotifications.rejected, (state, { payload } = {}) => {
        state.notificationsLoading = false;
        state.notificationsError = payload;
      })



      .addCase(deleteNotificationThunk.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteNotificationThunk.fulfilled, (state, action) => {
        state.deleteLoading = false;

        const deletedId = action.payload?.id;

        state.notifications.notification = state.notifications.notification.filter(
          (item) => item.id !== deletedId
        );
      })
      .addCase(deleteNotificationThunk.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload || "Something went wrong";
      })



      .addCase(readNotificationThunk.pending, (state) => {
        state.readLoading = true;
        state.readError = null;
      })
      .addCase(readNotificationThunk.fulfilled, (state, action) => {
        state.readLoading = false;
        const updatedId = action.payload?.id;

        state.notifications.notification = state.notifications.notification.map((item) =>
          Number(item.id) === Number(updatedId)
            ? { ...item, userNotifications: [{ ...item?.userNotifications?.[0], isRead: true }] }
            : item
        );
      })
      .addCase(readNotificationThunk.rejected, (state, action) => {
        state.readLoading = false;
        state.readError = action.payload || "Something went wrong";
      })


      .addCase(getSupportQueriesThunk.pending, (state) => {
        state.supportQueryLoading = true;
        state.supportQueryError = null;
      })
      .addCase(getSupportQueriesThunk.fulfilled, (state, { payload } = {}) => {
        state.supportQueryData = payload;
        state.supportQueryLoading = false;
      })
      .addCase(getSupportQueriesThunk.rejected, (state, { payload } = {}) => {
        state.supportQueryLoading = false;
        state.supportQueryError = payload;
      })


      .addCase(createSupportQueryThunk.pending, (state) => {
        state.createSupportLoading = true;
        state.createSupportError = null;
        state.createSupportSuccess = null;
      })

      .addCase(createSupportQueryThunk.fulfilled, (state, { payload } = {}) => {
        state.createSupportSuccess = payload;
        state.createSupportLoading = false;
      })

      .addCase(createSupportQueryThunk.rejected, (state, { payload } = {}) => {
        state.createSupportLoading = false;
        state.createSupportError = payload;
      })



      .addCase(getSupportQueryDetailsThunk.pending, (state) => {
        state.queryDetailsLoading = true;
        state.queryDetailsError = null;
      })
      .addCase(getSupportQueryDetailsThunk.fulfilled, (state, { payload } = {}) => {
        const { mainThread } = payload;


        state.queryDetailsData = payload;
        state.queryDetailsLoading = false;

        state.queryThreadMessages = mainThread?.threadMessages ?? [];

      })
      .addCase(getSupportQueryDetailsThunk.rejected, (state, { payload } = {}) => {
        state.queryDetailsLoading = false;
        state.queryDetailsError = payload;
        state.queryThreadMessages = []
      })




      .addCase(createSupportMessageThunk.pending, (state) => {
        state.createQueryMessageLoading = true;
        state.createQueryMessageError = null;
        state.createQueryMessageSuccess = null;
      })

      .addCase(createSupportMessageThunk.fulfilled, (state, { payload } = {}) => {
        state.createQueryMessageSuccess = payload;
        state.createQueryMessageLoading = false;
      })

      .addCase(createSupportMessageThunk.rejected, (state, { payload } = {}) => {
        state.createQueryMessageLoading = false;
        state.createQueryMessageError = payload;
      })


      ;


  },
});

export const { handleLanguageChange, setUserSession, updateWalletBalance, prependNotification, appendMessages , reopenQuery } = authSlice.actions;
export default authSlice.reducer;
