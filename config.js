// config.js — конфигурация сайта под твой домен
const CONFIG = {
  apiBase: "https://www.klyukvagram.online",
  endpoints: {
    login: "/api/login",
    register: "/api/register"
  },
  ui: {
    redirectAfterLogin: "feed.html",
    loginTimeoutMs: 10000
  }
};
