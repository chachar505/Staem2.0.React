// Cliente REST central: acceso JWT en memoria y renovación mediante cookie HttpOnly.
let accessToken = null;
let refreshPending = null;
export function setAccessToken(value) { accessToken = value || null; }
export function clearAccessToken() { accessToken = null; }

async function parse(response) {
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch { return { error: text }; }
}
export async function refreshSession() {
  if (!refreshPending) {
    refreshPending = (async () => {
      const response = await fetch('/api/v1/auth/refresh', { method:'POST',credentials:'include' });
      const data = await parse(response);
      if (!response.ok) { accessToken = null; throw Error(data?.error || 'Sesión expirada'); }
      accessToken = data.accessToken;
      return data;
    })().finally(() => { refreshPending = null; });
  }
  return refreshPending;
}
export async function api(path, {method='GET',body, retry=true}={}) {
  const headers = { ...(body !== undefined ? {'Content-Type':'application/json'} : {}), ...(accessToken ? {Authorization:`Bearer ${accessToken}`} : {}) };
  let response;
  try { response = await fetch(path, {method, headers, credentials:'include', body:body === undefined ? undefined : JSON.stringify(body)}); }
  catch { throw Error('No se pudo conectar con el backend. Comprueba que Docker y el Gateway estén disponibles.'); }
  if (response.status===401 && retry && !path.startsWith('/api/v1/auth/')) {
    try { await refreshSession(); return api(path,{method,body,retry:false}); }
    catch { window.dispatchEvent(new Event('gameup:session-expired')); }
  }
  const data=await parse(response);
  if (!response.ok) throw Error(data?.error || `Error HTTP ${response.status}`);
  return data;
}
