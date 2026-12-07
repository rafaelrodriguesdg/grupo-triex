// Persistência no localStorage do navegador.

// ---------- armazenamento ----------
const PREFIX = 'triex-email:';
const store = {
  get(k) { try { const r = localStorage.getItem(PREFIX + k); return r ? JSON.parse(r) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* cheio ou bloqueado */ } },
};

export { store };
