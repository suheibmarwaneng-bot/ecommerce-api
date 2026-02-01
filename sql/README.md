# Database scripts

## Fix brand logo upload (logo too large)

If uploading a brand logo fails with "Logo image is too large for the database" or similar, the `logo_url` column is likely `VARCHAR(255)` and needs to be `TEXT`.

### Option 1: Run from project root (easiest)

Uses the same `.env` as your app:

```bash
npm run fix:brands-logo
```

Or:

```bash
node scripts/fix-brands-logo-url.js
```

### Option 2: Run SQL manually

1. Connect to your PostgreSQL database (psql, pgAdmin, or any client).
2. Run:

```sql
ALTER TABLE brands ALTER COLUMN logo_url TYPE TEXT;
```

Using psql:

```bash
psql -U YOUR_USER -d YOUR_DATABASE -f sql/002_alter_brands_logo_url_to_text.sql
```

Replace `YOUR_USER` and `YOUR_DATABASE` with your actual username and database name.

After running this once, brand logo upload (including base64 images) will work.
