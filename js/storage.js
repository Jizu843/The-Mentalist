// Acceso a localStorage a prueba de modo privado y cuotas llenas.
export const LS = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* sin persistencia: la sesión sigue funcionando */
    }
  },
};