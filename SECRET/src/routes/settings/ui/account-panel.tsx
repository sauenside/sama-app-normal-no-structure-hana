"use client";

import { useAccount } from "@/entities/account";
import { LogoutButton } from "@/features/logout-button";
import { PasswordForm } from "@/features/password-form";
import "./account-panel.css";

// Кто вошёл, смена пароля и выход
export const AccountPanel = () => {
  const { data: account } = useAccount();

  return (
    <>
      <div className="account-name">{account?.name}</div>
      <PasswordForm action={<LogoutButton />} />
    </>
  );
};
