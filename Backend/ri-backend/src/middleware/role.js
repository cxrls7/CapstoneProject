// US-03: Role-based views (Coder vs TL) -> blocks unauthorized access and can be logged
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    console.warn(
      `[RI] Unauthorized access attempt: user ${req.user ? req.user._id : 'unknown'} ` +
      `(role: ${req.user ? req.user.role : 'none'}) tried to access a route requiring [${allowedRoles.join(', ')}]`
    );
    return res.status(403).json({
      success: false,
      message: `Access denied. This action requires role: ${allowedRoles.join(' or ')}.`,
    });
  }
  next();
};

module.exports = { authorize };
