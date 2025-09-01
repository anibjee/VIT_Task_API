# VIT BFHL REST API

A REST API built for the VIT Full Stack assignment that processes input arrays and categorizes data according to specific requirements.

## API Endpoint

**Method**: POST  
**Route**: `/bfhl`  
**Status Code**: 200 (success)

## Request Format

```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

## Response Format

```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Features

- ✅ Categorizes input into numbers, alphabets, and special characters
- ✅ Separates even and odd numbers (returned as strings)
- ✅ Converts alphabets to uppercase
- ✅ Calculates sum of all numeric values
- ✅ Creates concatenation string with reverse order and alternating caps
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ CORS enabled

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Test the endpoint:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```

## Project Structure

```
├── server.js              # Main server file
├── utils/
│   ├── dataProcessor.js   # Core data processing logic
│   ├── validation.js      # Input validation utilities
│   └── constants.js       # Application constants
├── package.json
└── README.md
```

## Deployment

This API is ready for deployment on platforms like:
- Vercel
- Railway
- Render
- Heroku
- Any Node.js hosting provider

## Important Notes

- Replace the user information in `server.js` with your actual details
- All numbers are returned as strings as per specification
- The concat_string follows the exact logic: extract alphabets → concatenate → reverse → alternating caps