export function removeKey<T, K extends keyof T>(obj: T, keyname: K): Omit<T, K> {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { [keyname]: _, ...rest} = obj;
    return rest;
 }

 export function removeKeys<T>(obj: T, keynames: string[]): T {
    return Object.fromEntries(
        Object.entries(obj as object).filter(([key]) => !keynames.includes(key))
    ) as T
 }