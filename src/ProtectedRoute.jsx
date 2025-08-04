import { Navigate } from "react-router-dom";
import { useAppStore } from "./Store";

const ProtectedRoute = ({ children }) => {
  const { userId } = useAppStore();
  if (!userId) { 
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;