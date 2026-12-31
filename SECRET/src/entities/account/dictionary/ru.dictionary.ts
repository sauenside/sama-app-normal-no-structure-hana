export const ru = {
  name: "имя",
  password: "пароль",

  login: "войти",
  notLoggedIn: "не удалось войти",
  logout: "выйти",
  notLoggedOut: "не удалось выйти",

  currentPassword: "текущий пароль",
  newPassword: "новый пароль",
  newPasswordHint: "от {count} символов, после смены на остальных устройствах нужно будет войти заново",
  changePassword: "сменить пароль",
  passwordChanged: "пароль изменён",

  rules: {
    nameRequired: "введите имя",
    passwordRequired: "введите пароль",
    passwordShort: "не короче {count} символов",
  },
  errors: {
    INVALID_CREDENTIALS: "неверное имя или пароль",
    ACCOUNT_DISABLED: "аккаунт отключён",
    TOO_MANY_ATTEMPTS: "слишком много попыток, подождите 15 минут",
    WRONG_PASSWORD: "текущий пароль неверный",
  },
};

export type AccountDictionary = typeof ru;
