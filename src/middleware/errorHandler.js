module.exports = function errorHandler(err, req, res, next) {
  console.log("Error", err);
  res.status(500).json({
    success: false,
    message: err.message || "Internet Server Error ",
  });
};
