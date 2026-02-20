-- Initialize Postgres schema for the app
CREATE TABLE IF NOT EXISTS menu (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(8,2) NOT NULL,
  image TEXT
);

-- Sample data
INSERT INTO menu (name, description, price, image)
VALUES
  ('Samosa', 'Crispy potato-filled pastry', 20.00, '/images/samosa.jpg') ON CONFLICT DO NOTHING,
  ('Chakli', 'Crunchy spiral snack', 15.00, '/images/chakli.jpg') ON CONFLICT DO NOTHING,
  ('Namak Pare', 'Savory fried bites', 12.50, '/images/namakpare.jpg') ON CONFLICT DO NOTHING;
