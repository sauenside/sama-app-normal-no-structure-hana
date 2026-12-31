import type { AccountDictionary } from "./ru.dictionary";

export const en: AccountDictionary = {
  name: "name",
  password: "password",

  login: "sign in",
  notLoggedIn: "could not sign in",
  logout: "sign out",
  notLoggedOut: "could not sign out",

  currentPassword: "current password",
  newPassword: "new password",
  newPasswordHint: "at least {count} characters, other devices will have to sign in again after the change",
  changePassword: "change password",
  passwordChanged: "password changed",

  rules: {
    nameRequired: "enter the name",
    passwordRequired: "enter the password",
    passwordShort: "at least {count} characters",
  },
  errors: {
    INVALID_CREDENTIALS: "wrong name or password",
    ACCOUNT_DISABLED: "the account is turned off",
    TOO_MANY_ATTEMPTS: "too many attempts, wait 15 minutes",
    WRONG_PASSWORD: "the current password is wrong",
  },
};
