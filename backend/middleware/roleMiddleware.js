const authorize = (roles = []) => {
  return (req, res, next) => {
    const tokenRoles =
      req.auth?.realm_access?.roles || [];

    const hasRole = roles.some(role =>
      tokenRoles.includes(role)
    );

    if (!hasRole) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    next();
  };
};

module.exports = authorize;