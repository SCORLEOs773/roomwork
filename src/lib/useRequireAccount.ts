import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/useApp";

export function useRequireAccount() {
  const { user } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (action: () => void) => {
    if (user) action();
    else navigate(`/signup?next=${encodeURIComponent(pathname)}`);
  };
}
