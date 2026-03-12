import React from "react";
import { NavLink } from "react-router-dom";
import CustomInputField from "../../common/CustomInputField/CustomInputField";
import CustomButton from "../../common/CustomButton/CustomButton";
import useForgotPassword from "./hooks/useForgotPassword";
import { Form, Formik } from "formik";

const ForgotPassword = () => {
  const {
    forgotFormInitialValues,
    forgotPasswordSchema,
    handleForgotPassword,
    forgotPasswordLoading,
  } = useForgotPassword();

  return (
    <div className="flex !h-full bg-card sm:!bg-transparent rounded-xl sm:rounded-none sm:!h-[700px] !w-full justify-center items-stretch">

      <div className="text-TextColor bg-card !rounded-x hidden sm:block sm:rounded-none m-4 sm:!m-0 sm:!bg-[url(/assets/images/png/auth-bg.jpg)] bg-cover flex bg-center !h-full !w-[100%] sm:!w-[50%] sm:rounded-tl-xl sm:rounded-bl-xl">
        <div className="bg-transparent sm:!bg-AuthBg w-full !h-full flex flex-col justify-center sm:px-10 sm:rounded-tl-xl sm:rounded-bl-xl">
          <div className="bg-transparent hidden  sm:flex flex-col justify-center text-white-1000 items-center gap-2">
            <h2 className="text-4xl text-center font-semibold mb-6">
              Stream DFS
            </h2>
            <h4 className="text-2xl text-center font-semibold">Hey! Welcome</h4>
            <p className="text-sm ">Join Us and give Information to people</p>
          </div>
        </div>
      </div>  

      <div className="sm:flex sm:!w-[50%] h-full">
        <div className='bg-card rounded-xl sm:rounded sm:rounded-tr-xl sm:rounded-br-xl p-3 sm:p-5 flex flex-col items-center justify-center gap-2.5 w-full h-full'>
          <h2 className="text-2xl text-nowrap font-semibold mb-4.5">Forgot Password</h2>

          <Formik
            initialValues={forgotFormInitialValues}
            validationSchema={forgotPasswordSchema}
            onSubmit={handleForgotPassword}
          >
            {({ values, touched, errors, handleChange, handleBlur }) => (
              <Form>
                <CustomInputField
                  classFormControl="mb-6"
                  inputType="textField"
                  id="email"
                  name="email"
                  label="Email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  classErrorText="text-red-500 text-sm"
                  errorText={touched.email && errors.email}
                />

                <CustomButton
                  isLoading={forgotPasswordLoading}
                  disabled={forgotPasswordLoading}
                  buttonType="primary"
                  type="submit"
                  commonClass="!w-full"
                  classChildren={`!w-full`}
                >
                  Send
                </CustomButton>
                <span className="block my-2 text-gray-500 text-sm text-center">
                  Don’t have an account ?{" "}
                  <NavLink
                    to="?type=login"
                    className="text-secondary font-medium underline cursor-pointer hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    Login Here
                  </NavLink>
                </span>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
