import { Navigate } from 'react-router-dom';
import { getToken } from '../utils/api';

function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
