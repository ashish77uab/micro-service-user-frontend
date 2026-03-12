import React from 'react';
import * as Yup from 'yup';
import { Buffer } from 'buffer';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { resetPassword } from '../../../../redux/thunk/auth.thunk';

const useResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { resetPasswordLoading } = useSelector((state) => state.auth);

  const resetPasswordSchema = Yup.object().shape({
    password: Yup.string()
      .trim()
      .required('Password is required')
      .min(8, 'Password must be at least 8 characters')
      .max(64, 'Password must not exceed 64 characters'),

    confirmPassword: Yup.string()
      .required('Confirm your password')
      .oneOf([Yup.ref('password'), null], 'Passwords must match'),
  });

  const resetPasswordInitialValues = {
    password: '',
    confirmPassword: '',
  };

  const handleResetPassword = (values) => {
    const {  confirmPassword } = values;
    const payload = {
      token,
      newPassword: confirmPassword,
      // confirmPassword: confirmPassword,
    };
    dispatch(resetPassword({ payload, navigate }));
  };

  return {
      resetPasswordLoading,
      resetPasswordInitialValues,
      resetPasswordSchema,
      handleResetPassword
  };
};

export default useResetPassword;
