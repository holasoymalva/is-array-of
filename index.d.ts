/**
 * Validates that all elements in an array are of a specific type
 * @param arr - The array to validate
 * @param type - The type to check against (string for primitives, constructor function for objects)
 * @returns Returns true if all elements match the type, false otherwise
 */
declare function isArrayOf(arr: any[], type: string | Function): boolean;

export = isArrayOf;
