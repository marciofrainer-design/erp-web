import { useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContextType, AuthProviderProps, DatasnapTokenResponse } from "./types";
import { apiClient } from "@/infra/api/client";
import {
  clearStoredAuthSession,
  loadStoredAuthSession,
  saveStoredAuthSession,
} from "./storage";
import { setSelectedEmpresaId } from "../empresa/empresaSelection";
import { useNotify } from "@/hooks";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { IS_MOCK_MODE } from "@/infra/factories/adapterFactory";
import { mockAuthRoutes } from "@/mocks";

export function AuthProvider({ children }: AuthProviderProps) {
  const notify = useNotify();
  const { t } = useAppTranslation("common");
  const [session, setSession] = useState(() => loadStoredAuthSession());
  const [isLoading, setIsLoading] = useState(false);

  const login: AuthContextType["login"] = async (login, password) => {
    setIsLoading(true);

    try {
      let data;
      if (IS_MOCK_MODE) {
        data = mockAuthRoutes.Login({ login, password });
      } else {
        const url = `${import.meta.env.VITE_TOKEN_URL}`;
        const response = await apiClient.post<DatasnapTokenResponse>(url,
          {
            username: 'front',
            password: 'b3f7df4f75fcff3babef0728965a0aaa'
          }
        );
        data = response.data;
      }

      const token = data.token;
      if (!token) {
        notify.error(t("errors.tokenError"));
        return;
      }

      const user = { idusuario: 0, login: login, nmusuario: login };
      const authSession = { token, user };
      saveStoredAuthSession(authSession);
      setSession(authSession);
      return user;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearStoredAuthSession();
    setSelectedEmpresaId(null);
    setSession(null);
  };

  const value: AuthContextType = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: session !== null,
      isLoading,
      login,
      logout,
    }),
    [isLoading, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
