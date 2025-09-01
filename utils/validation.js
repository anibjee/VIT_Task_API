/**
 * Validates the input for the BFHL API
 * @param {Object} body - Request body
 * @returns {Object} Validation result
 */
function validateInput(body) {
  // Check if body exists
  if (!body) {
    return {
      isValid: false,
      error: "Request body is required"
    };
  }

  // Check if data field exists
  if (!body.data) {
    return {
      isValid: false,
      error: "Data field is required"
    };
  }

  // Check if data is an array
  if (!Array.isArray(body.data)) {
    return {
      isValid: false,
      error: "Data must be an array"
    };
  }

  // Check if all elements are strings
  for (let i = 0; i < body.data.length; i++) {
    if (typeof body.data[i] !== 'string') {
      return {
        isValid: false,
        error: `All elements must be strings. Element at index ${i} is ${typeof body.data[i]}`
      };
    }
  }

  return {
    isValid: true,
    error: null
  };
}

module.exports = { validateInput };