const jwt = require("jsonwebtoken");

const CLAIM_NAME = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name";
const CLAIM_GIVEN_NAME = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname";
const CLAIM_ROLE = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

function minutes() {
  return Number(process.env.JWT_EXPIRES_MINUTES || 20);
}

function createToken(usuario) {
  return jwt.sign(
    {
      [CLAIM_NAME]: usuario.email,
      [CLAIM_GIVEN_NAME]: usuario.nombre,
      [CLAIM_ROLE]: usuario.rol.nombre,
      usuarioId: usuario.id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: `${minutes()}m`,
      issuer: "ServidorFeiJWT",
      audience: "ClientesFeiJWT",
    }
  );
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET, {
    issuer: "ServidorFeiJWT",
    audience: "ClientesFeiJWT",
  });
}

function remainingSeconds(token) {
  const decoded = jwt.decode(token);
  if (!decoded || !decoded.exp) return 0;
  return Math.max(0, decoded.exp - Math.floor(Date.now() / 1000));
}

module.exports = { CLAIM_NAME, CLAIM_GIVEN_NAME, CLAIM_ROLE, createToken, verifyToken, remainingSeconds };
