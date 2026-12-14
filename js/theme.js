// cookie y no localStorage para que valga en todos los subdominios
const THEME_COOKIE = 'kb-theme';
const THEME_DOMAIN = location.hostname.endsWith('killobyte.es') ? '; domain=.killobyte.es' : '';
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

const savedTheme = () => document.cookie.match(/(?:^|; )kb-theme=(light|dark)/)?.[1] ?? null;

export const getTheme = () => document.documentElement.dataset.kbTheme ?? (darkQuery.matches ? 'dark' : 'light');

export const setTheme = (theme) => {
  document.documentElement.dataset.kbTheme = theme;
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax${THEME_DOMAIN}`;
  document.dispatchEvent(new CustomEvent('kb-theme', { detail: theme }));
};

const initialTheme = savedTheme();
if (initialTheme) document.documentElement.dataset.kbTheme = initialTheme;
