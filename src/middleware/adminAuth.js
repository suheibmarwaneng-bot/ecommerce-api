const env = require("../config/env");
function adminAuth(req, res, next) {
  const key = req.header("x-admin-key");
  if (!key || key !== env.ADMIN_KEY) {
    return res.status(401).json({
      success: false,
      message: "Admin Only ",
    });
  }
  next();
}
module.exports = adminAuth;
