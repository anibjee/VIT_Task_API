/**
 * Constants used throughout the application
 */

// API response codes
const STATUS_CODES = {
  SUCCESS: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

// Error messages
const ERROR_MESSAGES = {
  MISSING_DATA: "Data field is required",
  INVALID_DATA_TYPE: "Data must be an array",
  INVALID_ELEMENT_TYPE: "All elements must be strings",
  INTERNAL_ERROR: "Internal server error"
};

module.exports = {
  STATUS_CODES,
  ERROR_MESSAGES
};