/**
 * Validates that all elements in an array are of a specific type
 * @param {Array} arr - The array to validate
 * @param {string|Function} type - The type to check against (string for primitives, constructor function for objects)
 * @returns {boolean} - Returns true if all elements match the type, false otherwise
 */
function isArrayOf(arr, type) {
  if (!Array.isArray(arr)) {
    return false;
  }

  if (arr.length === 0) {
    return true;
  }

  // Handle string type names
  if (typeof type === 'string') {
    const lowerType = type.toLowerCase();
    
    return arr.every(element => {
      const elementType = typeof element;
      
      switch (lowerType) {
        case 'string':
          return elementType === 'string';
        case 'number':
          return elementType === 'number' && !isNaN(element);
        case 'boolean':
          return elementType === 'boolean';
        case 'function':
          return elementType === 'function';
        case 'object':
          return element !== null && elementType === 'object';
        case 'null':
          return element === null;
        case 'undefined':
          return element === undefined;
        case 'array':
          return Array.isArray(element);
        default:
          return false;
      }
    });
  }

  // Handle constructor functions
  if (typeof type === 'function') {
    return arr.every(element => element instanceof type);
  }

  return false;
}

module.exports = isArrayOf;
