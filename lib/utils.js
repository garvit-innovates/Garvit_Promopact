export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function sanitizeString(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim();
}
