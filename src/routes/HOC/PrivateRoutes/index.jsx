/* eslint-disable no-unused-vars */
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ isAuthenticated, Component }) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to='/?type=login' state={{ from: location }} replace />;
  }

  return <Component />;
};

export default PrivateRoute;
