import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { MyContext } from '../context/MyContext';

const AuthGuard = ({ children }) => {
  const { token } = useContext(MyContext);

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
};

export default AuthGuard;
