/**
 * Run this once to fix brand logo upload (when logo_url column is too small).
 * Uses the same DB connection as the app (.env).
 *
 * From project root: npm run fix:brands-logo  or  node scripts/fix-brands-logo-url.js
 */
const pool = require("../src/db/pool");

const sql = "ALTER TABLE brands ALTER COLUMN logo_url TYPE TEXT;";

pool
  .query(sql)
  .then(() => {
    console.log("Done. brands.logo_url is now TEXT. Logo upload should work.");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error:", err.message);
    if (err.message && err.message.includes("does not exist")) {
      console.log("Tip: Make sure the brands table and logo_url column exist.");
    }
    process.exit(1);
  });
