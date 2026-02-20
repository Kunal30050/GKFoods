import express from 'express';
import { Pool } from 'pg';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fooddelivery',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
});

pool
  .connect()
  .then((client) => {
    client.release();
    console.log('Postgres connected');
  })
  .catch((err) => console.error('Postgres connection error:', err.message));

const toPriceNumber = (value) => Number.parseFloat(value);

const validateMenuPayload = ({ name, price }) => {
  if (!name || typeof name !== 'string' || !name.trim()) {
    return 'Name is required.';
  }

  const parsedPrice = toPriceNumber(price);
  if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    return 'Price must be a number greater than 0.';
  }

  return null;
};

const validateOrderPayload = ({ customerName, phone, address, items }) => {
  if (!customerName || typeof customerName !== 'string' || !customerName.trim()) {
    return 'Customer name is required.';
  }

  if (!phone || typeof phone !== 'string' || !phone.trim()) {
    return 'Phone is required.';
  }

  if (!address || typeof address !== 'string' || !address.trim()) {
    return 'Address is required.';
  }

  if (!Array.isArray(items) || items.length === 0) {
    return 'At least one item is required.';
  }

  for (const item of items) {
    if (!Number.isInteger(item.menuId) || item.menuId <= 0) {
      return 'Each item must contain a valid menuId.';
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      return 'Each item must contain a quantity greater than 0.';
    }
  }

  return null;
};

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', message: err.message });
  }
});

app.get('/api/menu', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, description, price, image FROM menu ORDER BY id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/menu/:id', async (req, res) => {
  try {
    const menuId = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(menuId) || menuId <= 0) {
      return res.status(400).json({ error: 'Invalid menu id.' });
    }

    const result = await pool.query(
      'SELECT id, name, description, price, image FROM menu WHERE id = $1',
      [menuId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/menu', async (req, res) => {
  const { name, description = '', price, image = '' } = req.body;
  const error = validateMenuPayload({ name, price });

  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const result = await pool.query(
      `INSERT INTO menu (name, description, price, image)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, description, price, image`,
      [name.trim(), description.trim(), toPriceNumber(price), image.trim()],
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  const validationError = validateOrderPayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { customerName, phone, address, items } = req.body;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const menuIds = items.map((item) => item.menuId);
    const menuResult = await client.query(
      'SELECT id, name, price FROM menu WHERE id = ANY($1::int[]) ORDER BY id',
      [menuIds],
    );

    if (menuResult.rowCount !== new Set(menuIds).size) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'One or more menu items do not exist.' });
    }

    const menuMap = new Map(menuResult.rows.map((menuItem) => [menuItem.id, menuItem]));

    let totalAmount = 0;
    const normalizedItems = items.map((item) => {
      const menuItem = menuMap.get(item.menuId);
      const price = Number.parseFloat(menuItem.price);
      const lineTotal = price * item.quantity;
      totalAmount += lineTotal;

      return {
        menuId: item.menuId,
        quantity: item.quantity,
        unitPrice: price,
        lineTotal,
      };
    });

    const orderResult = await client.query(
      `INSERT INTO orders (customer_name, phone, address, total_amount, status)
       VALUES ($1, $2, $3, $4, 'PENDING')
       RETURNING id, customer_name, phone, address, total_amount, status, created_at`,
      [customerName.trim(), phone.trim(), address.trim(), totalAmount],
    );

    const order = orderResult.rows[0];

    for (const item of normalizedItems) {
      await client.query(
        `INSERT INTO order_items (order_id, menu_id, quantity, unit_price, line_total)
         VALUES ($1, $2, $3, $4, $5)`,
        [order.id, item.menuId, item.quantity, item.unitPrice, item.lineTotal],
      );
    }

    await client.query('COMMIT');

    return res.status(201).json({
      ...order,
      items: normalizedItems,
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    return res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, customer_name, phone, address, total_amount, status, created_at
       FROM orders
       ORDER BY created_at DESC`,
    );

    return res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/orders/:id', async (req, res) => {
  try {
    const orderId = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ error: 'Invalid order id.' });
    }

    const orderResult = await pool.query(
      `SELECT id, customer_name, phone, address, total_amount, status, created_at
       FROM orders
       WHERE id = $1`,
      [orderId],
    );

    if (orderResult.rowCount === 0) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    const itemsResult = await pool.query(
      `SELECT oi.id, oi.menu_id, m.name, oi.quantity, oi.unit_price, oi.line_total
       FROM order_items oi
       JOIN menu m ON m.id = oi.menu_id
       WHERE oi.order_id = $1
       ORDER BY oi.id`,
      [orderId],
    );

    return res.status(200).json({
      ...orderResult.rows[0],
      items: itemsResult.rows,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
