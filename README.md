# JWT OAuth Authentication

A Node.js project demonstrating JWT (JSON Web Token) encoding/decoding and HMAC signature generation for OAuth authentication and message signing.

## Overview

This project contains utilities for:

- **JWT Token Encoding/Decoding**: Convert JSON header and payload data to JWT format with Base64 URL-safe encoding
- **HMAC Signature Generation**: Create cryptographic signatures using SHA-256 with HMAC
- **Token Validation**: Decode and parse JWT tokens to extract claims

## Project Structure

### Files

1. **`jwtendec.js`** - Main JWT Encoding and Decoding Module

   - `b64(str)` - Converts string to URL-safe Base64 format
   - `encode(h, p)` - Encodes header and payload into JWT format
   - `decode(jwt)` - Decodes JWT token back to header and payload objects
   - Sample implementation with demo header and payload

2. **`header_payload.js`** - JWT Operations (Same as jwtendec.js)

   - Identical JWT encoding/decoding functionality
   - Used for JWT token manipulation

3. **`binary.js`** - HMAC Signature Generation
   - Creates HMAC-SHA256 signatures for message authentication
   - Uses a secret key to generate cryptographic signatures
   - Demonstrates message signing for data integrity

## Features

### JWT Encoding/Decoding (`jwtendec.js`)

#### Base64 URL-Safe Encoding

The `b64()` function implements RFC 4648 URL-safe Base64 encoding:

- Removes `=` padding characters
- Replaces `+` with `-`
- Replaces `/` with `_`

#### Encoding Function

```javascript
const header = {
  alg: "HS256",
};
const payload = {
  sub: "1234567890",
  name: "John Doe",
};
const token = encode(header, payload);
// Output: eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0
```

#### Decoding Function

```javascript
const decoded = decode(token);
// Returns: {
//   header: { alg: "HS256" },
//   payload: { sub: "1234567890", name: "John Doe" }
// }
```

### HMAC Signature Generation (`binary.js`)

This module generates cryptographic signatures for data integrity:

**Configuration:**

- Algorithm: SHA-256
- Secret Key: `MySecretKey`
- Message Format: URL-encoded parameters (e.g., `amount=1000&currency=USD`)

**Example:**

```bash
$ node binary.js
Signature: [hex-encoded-signature]
```

The signature can be used to verify that the message hasn't been tampered with.

## Installation

```bash
npm install
```

### Requirements

- **Node.js** v6.0.0 or higher
- No external npm dependencies required
  - `jwtendec.js` and `header_payload.js` use only built-in Node.js features
  - `binary.js` uses the built-in `crypto` module

## Usage

### Running JWT Operations

```bash
node jwtendec.js
```

This will:

1. Create a JWT token from the sample header and payload
2. Log the encoded JWT token
3. Decode the token and log the decoded header and payload

Expected output:

```
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0
{ header: { alg: 'HS256' }, payload: { sub: '1234567890', name: 'John Doe' } }
```

### Running HMAC Signature Generation

```bash
node binary.js
```

This will generate and display an HMAC-SHA256 signature for the sample message.

### Programmatic Usage

```javascript
// Import and use JWT functions
const encoded = encode({ alg: "HS256" }, { sub: "user123" });
const decoded = decode(encoded);
```

## JWT Structure

A standard JWT consists of three Base64-encoded parts separated by dots:

```
[Header].[Payload].[Signature]
```

In this implementation, we create the header and payload portions:

- **Header**: Contains metadata about the token

  - `alg`: Algorithm used (HS256 = HMAC with SHA-256)
  - `typ`: Token type (usually "JWT")

- **Payload**: Contains the claims (statements about the entity)

  - `sub`: Subject identifier
  - Custom claims can be added

- **Signature**: Created by signing the header and payload with a secret key

## How It Works

### Encoding Process

1. Convert header object to JSON string
2. Convert payload object to JSON string
3. Apply URL-safe Base64 encoding to both
4. Concatenate with a dot separator

### Decoding Process

1. Split the JWT by the dot separator
2. Decode each Base64 part from URL-safe format
3. Parse the JSON strings back to objects
4. Return the decoded header and payload

## Security Considerations

⚠️ **Important**: This is a learning/demonstration project. For production use:

- **Never hardcode secret keys** - Use environment variables
- **Implement signature verification** - Validate the signature using the secret key
- **Add token expiration** - Include `exp` claim with timestamp
- **Use HTTPS** - Always transmit tokens over encrypted connections
- **Use established libraries** - Consider using `jsonwebtoken` npm package for production
- **Implement proper error handling** - Add try-catch blocks and validation
- **Rotate secrets regularly** - Change secret keys periodically
- **Validate claims** - Check token structure and required fields before use

## Deprecated Features

⚠️ **Note**: The code uses `new Buffer()` which is deprecated in newer Node.js versions. For production, replace with:

```javascript
Buffer.from(str);
Buffer.from(headerB64, "base64");
```

## Future Enhancements

- [ ] Add complete JWT signature verification
- [ ] Support multiple signing algorithms (RS256, HS512, ES256, etc.)
- [ ] Implement token expiration handling (exp claim)
- [ ] Add token refresh mechanisms
- [ ] Add comprehensive error handling and validation
- [ ] Support custom claims and additional header fields
- [ ] Add TypeScript definitions
- [ ] Create unit tests
- [ ] Add CLI interface

## References

- [JWT.io - JWT Introduction](https://jwt.io/introduction)
- [RFC 7519 - JSON Web Token (JWT)](https://tools.ietf.org/html/rfc7519)
- [RFC 4648 - Base Encodings](https://tools.ietf.org/html/rfc4648)
- [Node.js Crypto Module](https://nodejs.org/api/crypto.html)
- [HMAC - Wikipedia](https://en.wikipedia.org/wiki/HMAC)
- [Node.js Buffer API](https://nodejs.org/api/buffer.html)

## Related Concepts

### What is JWT?

JWT (JSON Web Token) is a compact, URL-safe means of representing claims to be transferred between two parties. Commonly used for authentication and authorization in web applications.

### What is HMAC?

HMAC (Hash-based Message Authentication Code) is a mechanism for calculating a message authentication code using a cryptographic hash function combined with a secret key.

### URL-Safe Base64

Standard Base64 uses characters that have special meaning in URLs (`+`, `/`, `=`). URL-safe Base64 replaces these with URL-safe characters (`-`, `_`).

## License

MIT

---

**Author**: Rajesh Kumar  
**Repository**: [jwtoauth](https://github.com/rajeshkumar-ps/jwtoauth)  
**Last Updated**: November 11, 2025
