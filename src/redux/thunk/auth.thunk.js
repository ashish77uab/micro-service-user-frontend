import { createAsyncThunk } from "@reduxjs/toolkit";
import { Buffer } from "buffer";
import {
  createQueryMessage,
  createQueryTicket,
  deleteNotification,
  forgotPasswordService,
  loginService,
  logoutService,
  readNotification,
  resendMailService,
  resetPasswordService,
  signupService,
  updateMessageRead,
  updateQueryStatus,
  uploadDocument,
  uploadProfilePic,
} from "../../network/postRequests";
import {
  userPasswordUpdate,
  userProfileUpdate,
} from "../../network/putRequest";
import { removeLoginToken, setLoginToken } from "../../network/storageUtils";
import toast from "react-hot-toast";
import { appendMessages, reopenQuery, setUserSession } from "../slices/auth.slice";
import {
  fetchDocumentLabels,
  fetchUserDocuments,
  getNotifications,
  getSupportQueries,
  getSupportQueryDetails,
  getUserService,
  verifyEmailService,
} from "../../network/getRequests";

export const userLogin = createAsyncThunk(
  "user/login",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const {
        values: { username, password },
        navigate,
      } = data;
      // const encodedPassword = Buffer.from(password).toString("base64");
      const res = await loginService({
        username,
        password
      });

      const { data: { data: { user, accessToken } = {} } = {} } = res;
      if (accessToken) {
        toast.success("Logged In successfull");

        dispatch(setUserSession(!!accessToken));
        // dispatch(setReferCode())
        await setLoginToken(accessToken);
        navigate("/");
      }
      dispatch(getUserInfo());
      return user;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "Login failed");
    }
  }
);

export const userSignUp = createAsyncThunk(
  "user/signup",
  async (data, { rejectWithValue }) => {
    const { payload, navigate } = data;
    try {
      const res = await signupService(payload);
      if (res) {
        toast.success("Sign-up completed! Please check your email and verify your account.");
        navigate("/?type=login");
      }
      return res?.data?.data?.user;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "Signup failed");
    }
  }
);

export const getUserInfo = createAsyncThunk(
  "user/info",
  async (data, { rejectWithValue }) => {
    try {
      const res = await getUserService();
      return res?.data?.data;
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Error in fetching data"
      );
    }
  }
);



export const getUserNotifications = createAsyncThunk(
  "user/notifications",
  async (data, { rejectWithValue }) => {
    try {
      const res = await getNotifications(data);
      return res?.data?.data;
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Error in fetching data"
      );
    }
  }
);




export const getSupportQueriesThunk = createAsyncThunk(
  "user/support-queries",
  async (data, { rejectWithValue }) => {
    try {
      const res = await getSupportQueries(data);
      return res?.data?.data;
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Error in fetching data"
      );
    }
  }
);



export const getSupportQueryDetailsThunk = createAsyncThunk(
  "user/support-query-details",
  async (data, { rejectWithValue }) => {
    try {
      const res = await getSupportQueryDetails(data);
      return res?.data?.data;
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Error in fetching data"
      );
    }
  }
);




export const readNotificationThunk = createAsyncThunk(
  "user/read-notification",
  async (data, { rejectWithValue }) => {
    try {
      const res = await readNotification(data);
      return { id: data?.notificationId, ...res?.data?.data };

    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description
      );
    }
  }
);



export const deleteNotificationThunk = createAsyncThunk(
  "user/delete-notification",
  async (data, { rejectWithValue }) => {

    try {
      const res = await deleteNotification(data);
      return { id: data?.notificationId, ...res?.data?.data };

    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description
      );
    }
  }
);


export const userLogout = createAsyncThunk(
  "user/logout",
  async (values, { rejectWithValue }) => {
    const { payload, navigate } = values;
    try {
      const res = await logoutService(payload);
      if (res) {
        removeLoginToken();
        toast.success("Logged out successfully.");
        navigate("/");
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "Logout failed");
    }
  }
);

export const forgotPassword = createAsyncThunk(
  "user/forgot-password",
  async ({ values, navigate }, { rejectWithValue }) => {
    try {
      const res = await forgotPasswordService(values);
      if (res) {
        navigate("/");
        toast.success("Please check your email");
      }
      return res;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "Signup failed");
    }
  }
);

export const resetPassword = createAsyncThunk(
  "user/reset-password",
  async ({ payload, navigate }, { rejectWithValue }) => {
    try {
      const res = await resetPasswordService(payload);
      if (res) {
        navigate("/");
        toast.success("Your password has been changed successfully");
      }
      return res;
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Reset Password failed"
      );
    }
  }
);

export const verifyEmail = createAsyncThunk(
  "user/verify-email",
  async ({ token }, { rejectWithValue }) => {
    try {
      const res = await verifyEmailService({ token });
      toast.success("Email Verified Successfully");
      return res;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.error[0].description || 'Something went wrong');
    }
  }
);


export const resendMail = createAsyncThunk(
  "user/resend-email",
  async (data, { rejectWithValue }) => {
    try {
      const res = await resendMailService(data);
      if (res) {
        toast.success("Email send Successfully");
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "Verification failed");
    }
  }
)
export const updateProfile = createAsyncThunk(
  "user/update-profile",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await userProfileUpdate(data);
      if (res.data.data) {
        toast.success(res?.data?.data?.message || "Updated successfully");
        dispatch(getUserInfo());
        return res?.data?.data;
      }
    } catch (error) {
      return rejectWithValue(
        error?.[0]?.description || "Profile update failed"
      );
    }
  }
);

export const updatePassword = createAsyncThunk(
  "user/update-password",
  async (data, { rejectWithValue }) => {
    try {
      const res = await userPasswordUpdate(data);
      if (res.data.data) {
        toast.success(res?.data?.data?.message || "Updated successfully");
        return res?.data?.data;
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);



export const createSupportQueryThunk = createAsyncThunk(
  "user/create-query",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createQueryTicket(data);
      if (res.data.data) {
        toast.success(res?.data?.data?.message || "Created successfully");
        return res?.data?.data;
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);



export const queryStatusUpdate = createAsyncThunk(
  "user/update-status-query",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const { payload, callback } = data ?? {};
      const res = await updateQueryStatus(payload);
      if (res.data.data) {
        toast.success(res?.data?.data?.message || "Query updated successfully");
        dispatch(reopenQuery(payload));
        callback();
        return res?.data?.data;
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);



export const createSupportMessageThunk = createAsyncThunk(
  "user/create-message",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const res = await createQueryMessage(data);


      if (res.data.data) {
        const payload = {
          userId: res?.data?.data?.threadMessage?.userId,
          messageId: res?.data?.data?.threadMessage?.id,
        }
        const readRes = await updateMessageRead(payload);

        const messageData = res?.data?.data;

        const messagePayload = {
          ...messageData?.threadMessage,
          threadAttachements: messageData?.threadMessage?.filePath ? [
            {
              filePath: messageData?.threadMessage?.filePath,
            },
          ] : [],
        }
        dispatch(appendMessages(messagePayload))
        return res?.data?.data;
      }
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);




export const getDocumentLabels = createAsyncThunk(
  "user/document-labels",
  async (data, { rejectWithValue }) => {
    try {
      const res = await fetchDocumentLabels();
      return res?.data?.data?.documentLabels;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);

export const getUserDocuments = createAsyncThunk(
  "user/user-document-data",
  async (data, { rejectWithValue }) => {
    try {
      const res = await fetchUserDocuments();
      return res?.data?.data?.documents;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);

export const uploadKycDocument = createAsyncThunk(
  "user/kyc-document-upload",
  async (data, { rejectWithValue }) => {
    try {
      const { formData, shiftTab } = data;
      const res = await uploadDocument(formData);
      if (res) {
        toast.success(res?.data?.data?.message || "Updated successfully");
        shiftTab();
        return res?.data?.data;
      }
      return res?.data?.data?.documents;
    } catch (error) {
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);
export const uploadProfile = createAsyncThunk(
  "user/profile-pic",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const { formData } = data;
      const res = await uploadProfilePic(formData);
      if (res) {
        toast.success(res?.data?.data?.message || "Updated successfully");
        await dispatch(getUserInfo());
        return res?.data?.data;
      }

      return res?.data?.data?.documents;
    } catch (error) {
      toast.error(error?.response?.statusText || "failed");
      return rejectWithValue(error?.[0]?.description || "failed");
    }
  }
);