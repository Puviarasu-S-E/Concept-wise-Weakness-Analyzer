import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../utils/localStorage';

function PrivateRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
