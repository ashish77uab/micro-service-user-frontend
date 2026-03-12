import React from "react";
import { Formik, Form } from "formik";
import { NavLink } from "react-router-dom";
import useLogin from "./hooks/useLogin";
import CustomButton from "../../common/CustomButton/CustomButton";
import CustomInputField from "../../common/CustomInputField/CustomInputField";

const Login = () => {
  const { loginSchema, loginLoading, loginFormInitialValues, handleLogin } =
    useLogin();

  return (
    <div className="bg-card rounded-xl sm:rounded sm:rounded-tr-xl sm:rounded-br-xl p-3 sm:p-5 flex flex-col items-center justify-center gap-2.5 w-full h-full">
      <h2 className="text-2xl text-center font-semibold">Login</h2>
      <p className="text-sm text-gray-to-white-600 mb-4">
        Welcome Back, You've been Missed!
      </p>

      <Formik
        initialValues={loginFormInitialValues}
        validationSchema={loginSchema}
        onSubmit={handleLogin}
      >
        {({ values, touched, errors, handleChange, handleBlur }) => (
          <Form className="w-[80%] sm:w-[70%]">
            <CustomInputField
              inputType="textField"
              id="username"
              name="username"
              label="User Name"
              placeholder="Enter your User Name"
              // classInputField='!text-TextColor'

              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              classErrorText="text-danger-1000 text-xs"
              errorText={touched.username && errors.username}
            />

            <CustomInputField
              inputType="passwordField"
              id="password"
              name="password"
              label="Password"
              placeholder="Enter your password"
              fieldLink="Forgot The Password?"
              // classInputField='!text-FooterHeadText'
              fieldLinkRedirection="?type=forgot-password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              classErrorText="text-danger-1000 text-xs"
              errorText={touched.password && errors.password}
            />

            <CustomButton
              isLoading={loginLoading}
              type="submit"
              disabled={loginLoading}
              buttonType="primary"
              commonClass="!w-full !justify-center  !rounded-3xl"
              classChildren={`!w-full`}
            >
              Log In
            </CustomButton>

            <span className="block my-2 text- text-sm text-gray-to-white-600 text-center">
              Don’t have an account?{" "}
              <NavLink
                to="/?type=signup"
                className="text-primary no-underline font-medium  cursor-pointer hover:text-primary transition-all duration-300 ease-in-out"
              >
                Sign Up
              </NavLink>
            </span>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
