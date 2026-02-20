-- Database schema for instant food delivery backend

CREATE TABLE IF NOT EXISTS menu (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price NUMERIC(10, 2) NOT NULL CHECK (price > 0),
  image TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_id INTEGER NOT NULL REFERENCES menu(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price > 0),
  line_total NUMERIC(10, 2) NOT NULL CHECK (line_total > 0)
);

-- Seed menu items only if not already present
INSERT INTO menu (name, description, price, image)
SELECT *
FROM (
  VALUES
    ('Samosa', 'Crispy potato-filled pastry', 20.00, '/images/samosa.jpg'),
    ('Chakli', 'Crunchy spiral snack', 15.00, '/images/chakli.jpg'),
    ('Namak Pare', 'Savory fried bites', 12.50, '/images/namakpare.jpg')
) AS seed_data(name, description, price, image)
WHERE NOT EXISTS (SELECT 1 FROM menu);
