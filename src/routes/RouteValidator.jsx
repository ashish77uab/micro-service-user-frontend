import useAuth from '../hooks/useAuth';
import PrivateRoute from './HOC/PrivateRoutes/index';

const RouteValidator = ({ component: Component, isPrivate }) => {
  const { isAuthenticated } = useAuth();
  return (
    <>
      {isPrivate ? (
        <PrivateRoute isAuthenticated={isAuthenticated} Component={Component} />
      ) : (
        <Component />
      )}
    </>
  );
};

export default RouteValidator;
