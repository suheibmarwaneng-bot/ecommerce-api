-- ============================================================
-- Fix: Brand logo upload fails (image too large for column)
-- ============================================================
-- The logo_url column is often VARCHAR(255) or similar.
-- Base64 images need TEXT. Run this once on your database.
-- ============================================================

-- PostgreSQL:
ALTER TABLE brands ALTER COLUMN logo_url TYPE TEXT;

-- If you get "column does not exist", add it first:
-- ALTER TABLE brands ADD COLUMN IF NOT EXISTS logo_url TEXT;
