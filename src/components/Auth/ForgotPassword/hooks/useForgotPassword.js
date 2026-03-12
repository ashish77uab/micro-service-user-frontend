import React from 'react';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword } from '../../../../redux/thunk/auth.thunk';
import { useNavigate } from 'react-router-dom';

const useForgotPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { forgotPasswordLoading } = useSelector((state) => state.auth);

  const forgotFormInitialValues = {
    email: ''
  };

  const forgotPasswordSchema = Yup.object().shape({
    email: Yup.string()
      .trim()
      .required('Email is required')
      .email('Invalid email format')
      .min(5, 'Email must be at least 5 characters')
      .max(50, 'Email must not exceed 50 characters'),
  });

  const handleForgotPassword = (values) => {
    dispatch(forgotPassword({values, navigate}));
  };

  return {
      forgotPasswordLoading,
      forgotFormInitialValues,
      forgotPasswordSchema,
      handleForgotPassword
  };
};

export default useForgotPassword;
