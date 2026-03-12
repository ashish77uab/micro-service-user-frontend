import { getAccessToken } from "../network/storageUtils";

export default function useAuth() {
  const user = !!getAccessToken();
  return { isAuthenticated: user };
}
