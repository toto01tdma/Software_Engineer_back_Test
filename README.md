# Alien Numeral Converter API

A Node.js Express API that converts alien numeral strings to integers using a Roman numeral-like system.

## Overview

This API provides an endpoint to convert alien numerals to their integer equivalents. The alien numeral system uses the following character mappings:

| Character | Value |
|-----------|-------|
| A         | 1     |
| B         | 5     |
| Z         | 10    |
| L         | 50    |
| C         | 100   |
| D         | 500   |
| R         | 1000  |

### Conversion Rules

- Characters are generally added together from left to right
- When a smaller value appears before a larger value, it is subtracted instead of added
- Example: `AB` = 1 + 5 = 6, but `BA` = 5 - 1 = 4

## Prerequisites

- Node.js (version 12 or higher)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/toto01tdma/Software_Engineer_back_Test.git
cd Software_Engineer_back_Test
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Start the server:
```bash
npm start
```

The server will start on `http://localhost:3000` and you'll see the message:
```
Server is running on http://localhost:3000
```

## API Usage

### Endpoint: POST /echo

Converts an alien numeral string to its integer equivalent.

**URL:** `http://localhost:3000/echo`

**Method:** `POST`

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "input": "ALIEN_NUMERAL_STRING"
}
```

**Success Response:**
```json
{
  "response": 123
}
```

**Error Response:**
```json
{
  "error": "Error message describing the issue"
}
```

## Examples

### Valid Requests

1. **Simple addition:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": "ABC"}'
```
Response: `{"response": 94}`

2. **With subtraction rule:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": "BAC"}'
```
Response: `{"response": 104}`

3. **Complex example:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": "RCDLZBA"}'
```
Response: `{"response": 1466}`

### Error Cases

1. **Invalid characters:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": "AXB"}'
```
Response: `{"error": "Invalid character 'X' found. Valid characters are: A, B, Z, L, C, D, R"}`

2. **Missing input field:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{}'
```
Response: `{"error": "Missing 'input' field in request body"}`

3. **Empty string:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": ""}'
```
Response: `{"error": "Input must be a non-empty string"}`

4. **Non-string input:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"input": 123}'
```
Response: `{"error": "Input must be a non-empty string"}`

## Testing with Postman

1. Open Postman
2. Create a new POST request to `http://localhost:3000/echo`
3. Set the header `Content-Type: application/json`
4. In the body, select "raw" and "JSON" format
5. Enter your request body:
   ```json
   {
     "input": "ABC"
   }
   ```
6. Send the request

## Error Handling

The API includes comprehensive error handling for:

- **Invalid characters**: Only A, B, Z, L, C, D, R are allowed
- **Missing input**: The request body must contain an "input" field
- **Invalid data types**: Input must be a string
- **Empty strings**: Input cannot be empty
- **Malformed JSON**: Invalid JSON in request body will return appropriate error

## Project Structure

```
Software_Engineer_back_Test/
├── index.js          # Main application file
├── package.json      # Project dependencies and scripts
├── package-lock.json # Dependency lock file
├── README.md         # This file
└── node_modules/     # Installed dependencies
```

## Development

The main application logic is in `index.js`:

- `alienToInt(s)`: Function that converts alien numerals to integers
- `POST /echo`: API endpoint that handles conversion requests
- Error handling for invalid inputs and server errors

## License

ISC

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## Support

If you encounter any issues or have questions, please create an issue in the GitHub repository.
