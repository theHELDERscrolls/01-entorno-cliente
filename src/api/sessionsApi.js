// Obtiene la lista de sesiones desde el archivo JSON público
export async function getSessions() {
  const res = await fetch("/data/sesiones.json");
  const data = await res.json();
  return data;
}
