import React from 'react';
import { useRouteError } from 'react-router-dom';
import NotFoundImg from '../../public/assets/images/gif/not-found.gif';

const ErrorPage = () => {
  const errorResponse = useRouteError();
  console.log('🚀 ~ ErrorPage ~ error:', errorResponse, errorResponse?.error?.message);

  return (
    <div>
      <h1>404 not found</h1>
      <img src={NotFoundImg} alt="not-found" />
    </div>
  );
};

export default ErrorPage;
