export function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Email o contraseña incorrectos";
  if (m.includes("email not confirmed")) return "Confirmá tu email antes de iniciar sesión";
  if (m.includes("already registered")) return "Ya existe una cuenta con ese email";
  if (m.includes("rate limit") || m.includes("too many")) return "Demasiados intentos. Esperá unos minutos";
  if (m.includes("network") || m.includes("fetch")) return "No hay conexión. Revisá tu internet e intentá de nuevo";
  if (m.includes("password")) return "La contraseña no cumple los requisitos";
  return "Ocurrió un error. Intentá de nuevo";
}