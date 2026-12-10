// Acceso de la pantalla de Marta. La entrada (código por aparato y PIN) la hace `../comun/entrada.js` contra la Edge Function `entrada-pantallas`;
// este módulo solo dice quién es la persona con el token que esa entrada dio. Quién es y qué ve lo decide la base (`acceso.sesion()` vía `panel_horas_sesion`), nunca esta página ni el PIN.
// Sin supabase-js, sin enlace mágico y sin sesión guardada en el navegador: el token vive en memoria y se renueva con la firma del aparato.
//
//   const acc = crearAcceso(CONFIG, { fetchFn: fetch });
//   await acc.quien(token)   // {persona, nombre, prueba, ambitos[]} o {error:'sin_sesion'}
export function crearAcceso(config, { fetchFn = globalThis.fetch.bind(globalThis) } = {}) {
  const url = config.url.replace(/\/+$/, "");
  return {
    quien: async (token) => {
      if (!token) return { error: "sin_sesion" };
      const r = await fetchFn(`${url}/rest/v1/rpc/panel_horas_sesion`, { method: "POST", headers: { apikey: config.anon, Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: "{}" });
      if (!r.ok) return { error: "sin_sesion" };
      return (await r.json()) ?? { error: "sin_sesion" };
    },
  };
}
