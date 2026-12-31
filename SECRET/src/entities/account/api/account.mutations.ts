import { useMutation } from "@tanstack/react-query";
import { accountApi } from "./account.api";

export const useLogin = () => useMutation({ mutationFn: accountApi.login });

export const useLogout = () => useMutation({ mutationFn: accountApi.logout });

export const useChangePassword = () => useMutation({ mutationFn: accountApi.changePassword });
