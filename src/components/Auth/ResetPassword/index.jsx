import React from 'react';
import useResetPassword from './hooks/useResetPassword';
import { Form, Formik } from 'formik';
import CustomInputField from '../../common/CustomInputField/CustomInputField';
import CustomButton from '../../common/CustomButton/CustomButton';

const ResetPassword = () => {
  const {
    resetPasswordInitialValues,
    resetPasswordSchema,
    handleResetPassword,
    resetPasswordLoading,
  } = useResetPassword();

  return (
    <div className="flex !h-full bg-card sm:!bg-transparent rounded-xl sm:rounded-none sm:!h-[700px] !w-full justify-center items-stretch">
     <div className="text-TextColor bg-card !rounded-xl hidden sm:block sm:rounded-none m-4 sm:!m-0 sm:!bg-[url(/assets/images/png/auth-bg.jpg)] bg-cover flex bg-center !h-full !w-[100%] sm:!w-[50%] sm:rounded-tl-xl sm:rounded-bl-xl">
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
      <div className="sm:flex sm:!w-[50%] w-full h-full">
      <div className='bg-card rounded-xl sm:rounded sm:rounded-tr-xl sm:rounded-br-xl p-3 sm:p-5 flex flex-col items-center justify-center gap-2.5 w-full h-full'> 
      <h2 className="text-2xl font-semibold mb-4.5">Reset Password</h2>

      <Formik
        initialValues={resetPasswordInitialValues}
        validationSchema={resetPasswordSchema}
        onSubmit={handleResetPassword}
      >
        {({ values, touched, errors, handleChange, handleBlur }) => (
          <Form>
            <CustomInputField
              inputType='passwordField'
              id='password'
              name='password'
              label='Password'
              placeholder='*******'
              classErrorText='text-red-500 text-sm'
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              errorText={touched.password && errors.password}
            />

            <CustomInputField
              inputType='passwordField'
              id='confirmPassword'
              name='confirmPassword'
              label='Confirm Password'
              placeholder='*******'
              classErrorText='text-red-500 text-sm'
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              errorText={touched.confirmPassword && errors.confirmPassword}
            />

            <CustomButton
              isLoading={resetPasswordLoading}
              disabled={resetPasswordLoading}
              buttonType='primary'
              type='submit'
              commonClass='!w-full'
              classChildren={`!w-full`}
            >
              Reset
            </CustomButton>
          </Form>
        )}
      </Formik>
      </div>
    </div>
    </div>
  );
};

export default ResetPassword;
