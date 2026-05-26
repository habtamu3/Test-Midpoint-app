const { expressjwt: jwt } = require('express-jwt');
const jwksRsa = require('jwks-rsa');

const keycloakAuth = jwt({
    secret: jwksRsa.expressJwtSecret({
        jwksUri: 'http://localhost:9090/realms/master/protocol/openid-connect/certs',
        cache: true,
        rateLimit: true,
    }),
    audience: 'midpoint_client',
    issuer: 'http://localhost:9090/realms/master',
    algorithms: ['RS256'],
});

module.exports = keycloakAuth;