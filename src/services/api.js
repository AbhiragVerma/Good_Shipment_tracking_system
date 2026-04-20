export async function trackPackage(id) {
  const res = await fetch(`http://localhost:3000/track/${id}`);
  return await res.text();
}