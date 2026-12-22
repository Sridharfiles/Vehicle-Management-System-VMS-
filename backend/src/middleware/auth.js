import jwt from "jsonwebtoken";

/**
 * Middleware that validates the Bearer JWT from the Authorization header.
 * Attaches the decoded user payload to `req.user` on success.
 */
export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Authentication token is required." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
}

