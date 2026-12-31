import { useQuery } from "@tanstack/react-query";
import { accountApi } from "./account.api";
import { accountKeys } from "./account.keys";

export const useAccount = () => useQuery({ queryKey: accountKeys.all, queryFn: accountApi.get });
