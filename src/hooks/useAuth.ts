import { useState } from "react";
import { getCurrentUser } from "@/lib/services/auth-service";

export function useAuth() {
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  async function checkAuth() {
    try {
      const user = await getCurrentUser();
      setIsAuthenticated(Boolean(user));
      return Boolean(user);
    } finally {
      setIsAuthLoading(false);
    }
  }

  return { isAuthLoading, isAuthenticated, checkAuth };
}
