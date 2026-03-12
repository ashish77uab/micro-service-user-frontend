import React from "react";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userLogin } from "../../../../redux/thunk/auth.thunk";

const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loginLoading } = useSelector((state) => state.auth);

  const loginFormInitialValues = {
    username: "",
    password: "",
  };

  const loginSchema = Yup.object().shape({
    username: Yup.string()
      .trim()
      .required("User name is required")
      .min(3, "User name must be at least 3 characters")
      .max(50, "User name must not exceed 50 characters"),

    password: Yup.string()
      .trim()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(30, "Password must not exceed 30 characters")
      .test(
        "not-empty",
        "Password cannot be empty or only spaces",
        (value) => value && value.trim().length > 0
      ),
  });

  const handleLogin = (values) => {
    dispatch(userLogin({ values, navigate }));
  };

  return {
    loginSchema,
    loginFormInitialValues,
    handleLogin,
    loginLoading,
  };
};

export default useLogin;
