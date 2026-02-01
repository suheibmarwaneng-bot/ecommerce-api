const pool = require("../db/pool");

//convert text to number
function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
//  GET /api/products?limit=10&page=1
function listProuducts(req, res, next) {
  const limit = toNumber(req.query.limit) || 10;
  const page = toNumber(req.query.page) || 1;
  const offset = (page - 1) * limit;
  const sql = `
    SELECT id, title, description, price, stock, is_active, created_at, brand, image_url
    FROM products
    WHERE is_active = true
    ORDER BY id DESC
    LIMIT $1 OFFSET $2`;
  pool.query(sql, [limit, offset], (err, result) => {
    if (err) return next(err);
    res.json({
      success: true,
      page,
      limit,
      count: result.rows.length,
      data: result.rows,
    });
  });
}

// GET /api/products/:id
function getProuductbyId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id))
    return res
      .status(400)
      .json({ success: false, message: "Invaild Prouduct Id" });
  const sql = `    SELECT id, title, description, price, stock, is_active, created_at, brand, image_url
    FROM products
    WHERE id = $1`;
  pool.query(sql, [id], (err, result) => {
    if (err) return next(err);
    if (result.rows.length === 0)
      return res
        .status(404)
        .json({ success: false, message: "Prouduct Not Found" });
    res.json({ success: true, data: result.rows[0] });
  });
}

// POST /api/product

function creatProuduct(req, res, next) {
  const title = (req.body.title || "").trim();
  const description = req.body.description || null;
  const price = toNumber(req.body.price);
  const stock = Number.isInteger(req.body.stock)
    ? req.body.stock
    : toNumber(req.body.stock);
  const is_active =
    req.body.is_active === undefined ? true : Boolean(req.body.is_active);
  const brand = req.body.brand ? String(req.body.brand).trim() : null;
  const image_url = req.body.image_url
    ? String(req.body.image_url).trim()
    : null;
  if (!title)
    return res
      .status(400)
      .json({ success: false, message: "Title is Required" });
  if (price === null || price < 0)
    res
      .status(400)
      .json({ success: false, message: "Price must be number > 0" });
  if (stock === null || stock < 0)
    res.status(400).json({
      success: false,
      message: " Stock must be an intger > 0",
    });
  const sql = `
    INSERT INTO products (title, description, price, stock, is_active, brand, image_url)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, title, description, price, stock, is_active, brand, image_url, created_at
  `;

  pool.query(
    sql,
    [title, description, price, stock, is_active, brand, image_url],
    (err, result) => {
      if (err) return next(err);

      res.status(201).json({
        success: true,
        message: "Product created",
        data: result.rows[0],
      });
    },
  );
}

// PUT /api/products/:id
function updateProuduct(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid prouduct id " });
  }
  const title =
    req.body.title !== undefined ? String(req.body.title).trim() : undefined;
  const description =
    req.body.description !== undefined ? req.body.description : undefined;
  const price =
    req.body.price !== undefined ? toNumber(req.body.price) : undefined;
  const stock =
    req.body.stock !== undefined ? toNumber(req.body.stock) : undefined;
  const is_active =
    req.body.is_active !== undefined ? Boolean(req.body.is_active) : undefined;
  const brand =
    req.body.brand !== undefined
      ? req.body.brand
        ? String(req.body.brand).trim()
        : null
      : undefined;
  const image_url =
    req.body.image_url !== undefined
      ? req.body.image_url
        ? String(req.body.image_url).trim()
        : null
      : undefined;
  if (title !== undefined && !title)
    return res
      .status(400)
      .json({ success: false, message: "Title Cannot be Emptey" });
  if (price !== undefined && (price === null || price < 0))
    return res
      .status(400)
      .json({ success: false, message: "Price must be Number >0" });
  if (
    stock !== undefined &&
    (stock === null || stock < 0 || !Number.isInteger(Number(stock)))
  )
    return res
      .status(400)
      .json({ success: false, message: "Stock must be an intger >0" });

  const fields = [];
  const values = [];
  let idx = 1;
  if (title !== undefined) {
    fields.push(`title=$${idx++}`);
    values.push(title);
  }
  if (description !== undefined) {
    fields.push(`description=$${idx++}`);
    values.push(description);
  }
  if (price !== undefined) {
    fields.push(`price=$${idx++}`);
    values.push(price);
  }

  if (stock !== undefined) {
    fields.push(`stock=$${idx++}`);
    values.push(stock);
  }
  if (is_active !== undefined) {
    fields.push(`is_active=$${idx++}`);
    values.push(is_active);
  }
  if (brand !== undefined) {
    fields.push(`brand=$${idx++}`);
    values.push(brand);
  }
  if (image_url !== undefined) {
    fields.push(`image_url=$${idx++}`);
    values.push(image_url);
  }

  if (fields.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Send at least one field to update" });
  }
  const sql = `
    UPDATE products
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING id, title, description, price, stock, is_active, brand, image_url, created_at

  `;
  values.push(id);
  pool.query(sql, values, (err, result) => {
    if (err) return next(err);
    if (result.rows.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Prouduct Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Prouduct Updated",
      data: result.rows[0],
    });
  });
}
// DELETE /api/products/:id (Soft delete:  is_active=false)
function deleteProuduct(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ success: false, message: "Invalid Id Prouduct" });
  }
  const sql = `
    UPDATE products
    SET is_active = false
    WHERE id = $1
    RETURNING id, title, is_active
  `;
  pool.query(sql, [id], (err, result) => {
    if (err) return next(err);
    if (result.rows.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Prouduct Not Found" });
    }
    res.status(200).json({
      success: true,
      message: "Prouduct Deleted(soft) ",
      data: result.rows[0],
    });
  });
}
// GET /api/public/products?limit=12&page=1&brand=Apple
function publicListProuduc(req, res, next) {
  const limit = toNumber(req.query.limit) || 12;
  const page = toNumber(req.query.page) || 1;
  const offset = (page - 1) * limit;
  const brand = (req.query.brand || "").trim() || null;
  let sql, params;
  if (brand) {
    sql = `
    SELECT id, title, description, price, stock, is_active, created_at, brand, image_url
    FROM products
    WHERE is_active = true AND brand = $3
    ORDER BY id DESC
    LIMIT $1 OFFSET $2
    `;
    params = [limit, offset, brand];
  } else {
    sql = `
    SELECT id, title, description, price, stock, is_active, created_at, brand, image_url
    FROM products
    WHERE is_active = true
    ORDER BY id DESC
    LIMIT $1 OFFSET $2
    `;
    params = [limit, offset];
  }
  pool.query(sql, params, (err, result) => {
    if (err) return next(err);
    res.json({
      success: true,
      page,
      limit,
      count: result.rows.length,
      data: result.rows,
    });
  });
}
// GET /api/public/products/:id
function publicGetprouductById(req, res, next) {
  id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ success: false, message: "Invalid Product Id" });
  }
  const sql = `  SELECT id, title, description, price, stock, is_active, created_at, brand, image_url
    FROM products
    WHERE id = $1 AND is_active = true`;
  pool.query(sql, [id], (err, result) => {
    if (err) return next(err);
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Prouduct Not Found",
      });
    }
    res.json({ success: true, data: result.rows[0] });
  });
}

module.exports = {
  listProuducts,
  getProuductbyId,
  creatProuduct,
  updateProuduct,
  deleteProuduct,
  publicListProuduc,
  publicGetprouductById,
};
