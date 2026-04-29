
export const removeUnderlineKeys = <T extends object>(obj: T): T => {
  if (!obj) return obj;
  const cleanEntries = Object.entries(obj).filter(([key]) => !key.includes('_'));
  return Object.fromEntries(cleanEntries) as T;
};