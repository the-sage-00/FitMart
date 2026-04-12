// server/middleware/verifyAdmin.js

/**
 * Middleware to verify that the authenticated user is an admin.
 * Must be used AFTER verifyFirebaseToken middleware.
 *
 * Checks req.user.uid against the ADMIN_UID environment variable.
 * Returns 403 Forbidden if the user is not the admin.
 */
const verifyAdmin = (req, res, next) => {
  const adminUid = process.env.ADMIN_UID;

  if (!adminUid) {
    console.error('ADMIN_UID is not set in environment variables');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  if (!req.user || req.user.uid !== adminUid) {
    return res.status(403).json({ error: 'Forbidden — admin access required' });
  }

  next();
};

module.exports = verifyAdmin;
