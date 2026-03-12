import React, { useEffect, useState } from 'react';
import { Formik, Form } from 'formik';
import { NavLink } from 'react-router-dom';
import SuccessIcn from '../../../../public/assets/images/png/SuccessIcn.png';
import CustomButton from '../../common/CustomButton/CustomButton';
import CustomInputField from '../../common/CustomInputField/CustomInputField'; // Add this import
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { verifyEmail } from '../../../redux/thunk/auth.thunk';
import useEmailResendToVerify from '../ForgotPassword/hooks/useEmailResendToVerify';

const EmailVerification = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [isTokenExpired, setIsTokenExpired] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }

    const TokenExpiredTypes = ["InvalidTokenErrorType", "WrongTokenTypeErrorType", "TokenExpiredError"];

    const verifyEmailToken = async () => {
      try {
        setIsLoading(true);
        const response = await dispatch(verifyEmail({ token: token }));

        if (verifyEmail.rejected.match(response)) {
          let errorName = '';

          if (response?.payload?.response?.data?.errors?.[0]?.name) {
            errorName = response.payload.response.data.errors[0].name;
          } else if (response?.payload?.name) {
            errorName = response.payload.name;
          } else if (response?.error?.name) {
            errorName = response.error.name;
          }


          const isExpired = TokenExpiredTypes.includes(errorName);
          setIsTokenExpired(isExpired);

          if (!isExpired) {
            navigate('/');
          }
        } else {
          setIsTokenExpired(false);
        }
      } catch (error) {
        console.log("Catch block error:", error);
        navigate('/');
      } finally {
        setIsLoading(false);
      }
    };

    verifyEmailToken();
  }, [token, dispatch, navigate]);

  const {
    forgotFormInitialValues,
    forgotPasswordSchema,
    handleForgotPassword,
    forgotPasswordLoading,
  } = useEmailResendToVerify();


  // Show loading state while verifying
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="text-center">
          <p>Verifying your email...</p>
        </div>
      </div>
    );
  }

  // Show resend mail UI if token is expired/invalid
  if (isTokenExpired) {
    return (
      <div className="flex !h-full bg-card sm:!bg-transparent rounded-xl sm:rounded-none sm:!h-[700px] !w-full justify-center items-stretch">
        <div className="text-TextColor bg-card !rounded-xl sm:rounded-none m-4 sm:!m-0 sm:!bg-[url(/assets/images/png/auth-bg.jpg)] bg-cover flex bg-center !h-full !w-[100%] sm:!w-[50%] sm:rounded-tl-xl sm:rounded-bl-xl">
          <div className="bg-transparent sm:!bg-AuthBg w-full !h-full flex flex-col justify-center sm:px-10 sm:rounded-tl-xl sm:rounded-bl-xl">
            <div className="bg-transparent hidden sm:flex flex-col justify-center text-foreground items-center gap-2">
              <h2 className="text-4xl text-center font-semibold mb-6">
                Stream DFS
              </h2>
              <h4 className="text-2xl text-center font-semibold">Hey! Welcome</h4>
              <p className="text-sm">Join Us and give Information to people</p>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex !w-[50%] h-full">
          <div className='bg-white rounded-xl sm:rounded sm:rounded-tr-xl sm:rounded-br-xl p-3 sm:p-5 flex flex-col items-center justify-center gap-2.5 w-full h-full'>
            <h2 className="text-2xl font-semibold mb-4.5">Resend Mail</h2>
            <p className="text-red-500 text-sm mb-4 text-center">
              Your verification link has expired or is invalid. Please request a new one.
            </p>

            <Formik
              initialValues={forgotFormInitialValues}
              validationSchema={forgotPasswordSchema}
              onSubmit={(values, { resetForm }) =>
                handleForgotPassword(values, resetForm)
              }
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
                    Don't have an account ?{" "}
                    <NavLink
                      to="?type=login"
                      className="text-black font-medium underline cursor-pointer hover:text-primary transition-all duration-300 ease-in-out"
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
  }

  // Show success UI if verification was successful
  return (
    <div className='text-center bg-white rounded-lg p-6'>
      <h2 className='text-2xl font-semibold mb-10'>Email verification</h2>

      <div className='text-center my-2.5 mx-auto'>
        <img className='mx-auto w-15 h-auto my-2' src={SuccessIcn} alt='icon' />
        <p className='text-center text-xl my-1'>Verification Successful!</p>
        <p className='mb-5 text-sm leading-6'>
          Your email is successfully verified.{' '}
        </p>

        <CustomButton
          onClick={handleBackToHome}
          buttonType='primary'
          commonClass='!justify-center !text-center !mx-auto'
        >
          Back
        </CustomButton>
      </div>
    </div>
  );
};

export default EmailVerification;