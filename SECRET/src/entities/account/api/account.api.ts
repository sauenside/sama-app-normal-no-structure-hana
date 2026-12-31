import { http } from "@/shared/api/client";
import { accountSchema, type Account, type Credentials, type PasswordChange } from "../model/account.schema";

export const accountApi = {
  get: async (): Promise<Account> => accountSchema.parse((await http.get("/auth/account")).data),
  login: async (credentials: Credentials) => {
    await http.post("/auth/login", credentials);
  },
  logout: async () => {
    await http.post("/auth/logout");
  },
  changePassword: async (change: PasswordChange) => {
    await http.patch("/auth/password", change);
  },
};
