import type { AccountDictionary } from "./ru.dictionary";

export const kk: AccountDictionary = {
  name: "аты",
  password: "құпиясөз",

  login: "кіру",
  notLoggedIn: "кіру мүмкін болмады",
  logout: "шығу",
  notLoggedOut: "шығу мүмкін болмады",

  currentPassword: "қазіргі құпиясөз",
  newPassword: "жаңа құпиясөз",
  newPasswordHint: "кемінде {count} таңба, ауыстырғаннан кейін басқа құрылғыларда қайта кіру керек болады",
  changePassword: "құпиясөзді ауыстыру",
  passwordChanged: "құпиясөз ауыстырылды",

  rules: {
    nameRequired: "атын енгізіңіз",
    passwordRequired: "құпиясөзді енгізіңіз",
    passwordShort: "кемінде {count} таңба",
  },
  errors: {
    INVALID_CREDENTIALS: "аты немесе құпиясөз қате",
    ACCOUNT_DISABLED: "аккаунт өшірілген",
    TOO_MANY_ATTEMPTS: "әрекет тым көп, 15 минут күтіңіз",
    WRONG_PASSWORD: "қазіргі құпиясөз қате",
  },
};
