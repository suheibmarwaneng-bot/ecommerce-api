const pool = require("../db/pool");
function health(req, res, next) {
  res.status(200).json({
    success: true,
    message: "API Running",
  });
}
function dbcheck(req, res, next) {
  pool.query("SELECT NOW() as now", (err, result) => {
    if (err) return next(err);
    res.json({
      success: true,
      message: "DB Connected",
      now: result.rows[0].now,
    });
  });
}
module.exports = { health, dbcheck };
