/**
 * Processes the input data array according to BFHL specifications
 * @param {Array<string>} data - Input data array
 * @returns {Object} Processed result
 */
function processData(data) {
  const result = {
    odd_numbers: [],
    even_numbers: [],
    alphabets: [],
    special_characters: [],
    sum: "0",
    concat_string: ""
  };

  let numericSum = 0;
  let allAlphaChars = [];

  for (const item of data) {
    // Check if item is a number
    if (isNumeric(item)) {
      const num = parseInt(item, 10);
      numericSum += num;
      
      if (num % 2 === 0) {
        result.even_numbers.push(item); // Keep as string
      } else {
        result.odd_numbers.push(item); // Keep as string
      }
    }
    // Check if item contains only alphabetic characters
    else if (isAlphabetic(item)) {
      result.alphabets.push(item.toUpperCase());
      // Add all individual characters to allAlphaChars
      for (const char of item) {
        allAlphaChars.push(char);
      }
    }
    // Everything else is a special character
    else {
      result.special_characters.push(item);
    }
  }

  // Set sum as string
  result.sum = numericSum.toString();

  // Process concatenation string
  result.concat_string = createConcatString(allAlphaChars);

  return result;
}

/**
 * Checks if a string represents a valid number
 * @param {string} str - String to check
 * @returns {boolean} True if numeric
 */
function isNumeric(str) {
  return !isNaN(str) && !isNaN(parseInt(str, 10)) && str.trim() !== '';
}

/**
 * Checks if a string contains only alphabetic characters
 * @param {string} str - String to check
 * @returns {boolean} True if alphabetic
 */
function isAlphabetic(str) {
  return /^[a-zA-Z]+$/.test(str);
}

/**
 * Creates the concatenation string with reverse order and alternating caps
 * @param {Array<string>} alphaChars - Array of alphabetic characters
 * @returns {string} Processed concatenation string
 */
function createConcatString(alphaChars) {
  if (alphaChars.length === 0) {
    return "";
  }

  // Convert all to uppercase, concatenate, then reverse
  const concatenated = alphaChars.join('').toUpperCase();
  const reversed = concatenated.split('').reverse().join('');

  // Apply alternating caps (starting with uppercase for first character)
  let result = '';
  for (let i = 0; i < reversed.length; i++) {
    if (i % 2 === 0) {
      result += reversed[i].toUpperCase();
    } else {
      result += reversed[i].toLowerCase();
    }
  }

  return result;
}

module.exports = { processData };