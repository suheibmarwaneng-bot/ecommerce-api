const pool = require("../db/pool");

function toNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function isLogoUrlTooLongError(err) {
  const msg = (err.message || "").toLowerCase();
  return (
    msg.includes("value too long") ||
    msg.includes("varying") ||
    msg.includes("string data right truncation") ||
    msg.includes("data too long")
  );
}

function isDuplicateBrandNameError(err) {
  return (
    err.code === "23505" ||
    (err.constraint && err.constraint === "brands_name_key")
  );
}

// GET /api/brands (Admin)
function listBrands(req, res, next) {
  const sql = `SELECT id, name, logo_url, is_active, created_at
    FROM brands
    ORDER BY id DESC`;
  pool.query(sql, [], (err, result) => {
    if (err) return next(err);
    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  });
}
// POST /api/brands (Admin)
function creatBrand(req, res, next) {
  const name = (req.body.name || "").trim();
  const logo_url = req.body.logo_url ? String(req.body.logo_url) : null;
  const is_active =
    req.body.is_active === undefined ? true : Boolean(req.body.is_active);
  if (!name)
    return res.status(400).json({
      success: false,
      message: "Brand Name is required",
    });
  const sql = `
    INSERT INTO brands (name, logo_url, is_active)
    VALUES ($1,$2,$3)
    RETURNING id, name, logo_url, is_active, created_at
  `;
  pool.query(sql, [name, logo_url, is_active], (err, result) => {
    if (err) {
      if (isLogoUrlTooLongError(err)) {
        return res.status(400).json({
          success: false,
          message:
            "Logo image is too large for the database. Run this SQL on your database: ALTER TABLE brands ALTER COLUMN logo_url TYPE TEXT;",
        });
      }
      if (isDuplicateBrandNameError(err)) {
        return res.status(400).json({
          success: false,
          message: "A brand with this name already exists.",
        });
      }
      return next(err);
    }
    res
      .status(200)
      .json({ success: true, message: "Brand Created", data: result.rows[0] });
  });
}
// PUT /api/brands/:id (Admin)
function updateBrand(req, res, next) {
  const id = toNumber(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({
      success: false,
      message: "Invalid brand id",
    });
  const name = (req.body.name || "").trim();
  const logo_url = req.body.logo_url ? String(req.body.logo_url) : null;
  const is_active =
    req.body.is_active === undefined ? true : Boolean(req.body.is_active);
  const fields = [];
  const value = [];
  let idx = 1;
  if (name !== undefined) {
    if (!name)
      return res
        .status(400)
        .json({ success: false, message: "Name cannot be empty" });
    fields.push(`name=$${idx++}`);
    value.push(name);
  }
  if (req.body.logo_url !== undefined) {
    fields.push(`logo_url=$${idx++}`);
    value.push(logo_url || null);
  }
  if (is_active !== undefined) {
    fields.push(`is_active=$${idx++}`);
  }
  if (fields.length === 0)
    return res
      .status(400)
      .json({ success: false, message: "Please send at least one field" });
  const sql = `
    UPDATE brands
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING id, name, logo_url, is_active, created_at
  `;
  value.push(id);
  pool.query(sql, value, (err, result) => {
    if (err) {
      if (isLogoUrlTooLongError(err)) {
        return res.status(400).json({
          success: false,
          message:
            "Logo image is too large for the database. Run this SQL on your database: ALTER TABLE brands ALTER COLUMN logo_url TYPE TEXT;",
        });
      }
      if (isDuplicateBrandNameError(err)) {
        return res.status(400).json({
          success: false,
          message: "A brand with this name already exists.",
        });
      }
      return next(err);
    }
    if (result.rows.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "Brand Not Found" });
    res
      .status(200)
      .json({ success: true, data: result.rows[0], message: "Brand Updated" });
  });
}
// DELETE /api/brands/:id (Admin) soft delete
function deleteBrand(req, res, next) {
  const id = toNumber(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({
      success: false,
      message: "Invaild Brand id ",
    });
  const sql = `
    UPDATE brands SET is_active=false
    WHERE id=$1
    RETURNING id, name, is_active
  `;
  pool.query(sql, [id], (err, result) => {
    if (err) return next(err);
    if (result.rows.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "Brand Not Found" });
    res
      .status(200)
      .json({ success: true, message: "Brand Deleted", data: result.rows[0] });
  });
}
//  Public: GET /api/public/brands
function publicListBrands(req, res, next) {
  const sql = `
    SELECT id, name, logo_url
    FROM brands
    WHERE is_active=true
    ORDER BY name ASC
  `;
  pool.query(sql, [], (err, result) => {
    if (err) return next(err);
    res.status(200).json({ success: true, data: result.rows });
  });
}
module.exports = {
  listBrands,
  creatBrand,
  updateBrand,
  deleteBrand,
  publicListBrands,
};
