const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

/**
 * Loads the public PEM key, preferring a file on disk over an env var.
 */
function loadPublicKey() {
  const pathEnvVar = process.env.JWT_PUBLIC_KEY_PATH;
  const defaultPath = path.resolve(__dirname, 'keys', 'public.pem');

  let key = null;
  let source = null;

  if (fs.existsSync(defaultPath)) {
    key = fs.readFileSync(defaultPath, 'utf8');
    source = defaultPath;
  } else if (pathEnvVar) {
    const resolved = path.isAbsolute(pathEnvVar)
      ? pathEnvVar
      : path.resolve(process.cwd(), pathEnvVar);
    key = fs.readFileSync(resolved, 'utf8');
    source = resolved;
  } else if (process.env.JWT_PUBLIC_KEY) {
    key = normalizePemFromEnvString(process.env.JWT_PUBLIC_KEY);
    source = 'env:JWT_PUBLIC_KEY';
  }

  if (!key) {
    throw new Error(
      `JWT_PUBLIC_KEY not found. Set JWT_PUBLIC_KEY_PATH to a PEM file, ` +
        `place one at ${defaultPath}, or set JWT_PUBLIC_KEY directly.`,
    );
  }

  key = key.trim();

  if (!/-----BEGIN PUBLIC KEY-----[\s\S]+-----END PUBLIC KEY-----/.test(key)) {
    throw new Error(
      `JWT_PUBLIC_KEY (loaded from ${source}) does not look like a valid ` +
        `public key PEM. First 30 chars: ${JSON.stringify(key.slice(0, 30))}`,
    );
  }

  return key;
}

function normalizePemFromEnvString(value) {
  let key = value.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  return key.replace(/\\n/g, '\n');
}

const JWT_PUBLIC_KEY = loadPublicKey();

/**
 * Verifies signature, expiry, and token type. Does NOT check revocation
 * — use verifyTokenWithRevocationCheck for that.
 */
function verifyToken(token, expectedType) {
  const decoded = jwt.verify(token, JWT_PUBLIC_KEY, { algorithms: ['RS256'] });
  if (expectedType && decoded.type !== expectedType) {
    throw new Error(`Token is not a ${expectedType} token`);
  }
  return decoded;
}

/**
 * Verifies the token AND checks it hasn't been revoked (logout, ban,
 * password change). Requires a connected Redis client — pass whatever
 * client instance this service already uses.
 *
 * Mirrors the key used by revokeSession() in the auth service's
 * tokenService.js: `revoked:${sessionId}`.
 */
async function verifyTokenWithRevocationCheck(
  token,
  expectedType,
  redisClient,
) {
  const decoded = verifyToken(token, expectedType);

  const isRevoked = await redisClient.get(`revoked:${decoded.sessionId}`);
  if (isRevoked) {
    const err = new Error('Session has been revoked');
    err.code = 'SESSION_REVOKED';
    throw err;
  }

  return decoded;
}

const verifyAccessToken = (token) => verifyToken(token, 'access');
const verifyRefreshToken = (token) => verifyToken(token, 'refresh');

const verifyAccessTokenWithRevocation = (token, redisClient) =>
  verifyTokenWithRevocationCheck(token, 'access', redisClient);

const verifyRefreshTokenWithRevocation = (token, redisClient) =>
  verifyTokenWithRevocationCheck(token, 'refresh', redisClient);

module.exports = {
  verifyToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyTokenWithRevocationCheck,
  verifyAccessTokenWithRevocation,
  verifyRefreshTokenWithRevocation,
};
