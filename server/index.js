const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

// Database connection
const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  avoidConnectOnInit: true,
});

// Handle pool errors gracefully
pool.on('error', (err) => {
  console.warn('Pool error (non-fatal):', err.message);
});

// Set search path for multi-tenant after a short delay
setTimeout(() => {
  pool.query('SET app.current_salon_id = $1', ['00000000-0000-0000-0000-000000000001']).catch(() => {});
}, 500);

// ========================================
// Health Check
// ========================================
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// ========================================
// API V1 Routes
// ========================================

// Salons routes
app.get('/api/v1/salons', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, trade_name, phone, email, address, city, state, postal_code, country, logo_url, timezone, currency, status, created_at FROM salons WHERE status = $1', ['active']);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/v1/salons/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, trade_name, phone, email, address, city, state, postal_code, country, logo_url, timezone, currency, status, created_at FROM salons WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Salon not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Users (Attendants) routes
app.get('/api/v1/users', async (req, res) => {
  try {
    const salonId = req.query.salon_id || '00000000-0000-0000-0000-000000000001';
    const result = await pool.query(
      'SELECT id, name, email, phone, role, is_active, created_at FROM users WHERE salon_id = $1 AND is_active = $2',
      [salonId, true]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/v1/users/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, phone, role, is_active, photo_url, created_at FROM users WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Services routes
app.get('/api/v1/services', async (req, res) => {
  try {
    const salonId = req.query.salon_id || '00000000-0000-0000-0000-000000000001';
    const result = await pool.query(
      'SELECT id, name, description, price, duration_minutes, category, is_active, sort_order FROM services WHERE salon_id = $1 AND is_active = $2 ORDER BY sort_order, name',
      [salonId, true]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/v1/services/:id', async (req, res) => {
  try {
    const salonId = req.query.salon_id || '00000000-0000-0000-0000-000000000001';
    const result = await pool.query(
      'SELECT id, name, description, price, duration_minutes, category, is_active FROM services WHERE id = $1 AND salon_id = $2',
      [req.params.id, salonId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Appointments routes
app.get('/api/v1/appointments', async (req, res) => {
  try {
    const salonId = req.query.salon_id || '00000000-0000-0000-0000-000000000001';
    let query = `
      SELECT a.id, a.salon_id, a.user_id, a.client_name, a.client_phone, a.client_email, 
             a.service_id, a.status, a.scheduled_at, a.started_at, a.completed_at, 
             a.duration_minutes, a.notes, a.source, a.created_at,
             u.name as attendant_name
      FROM appointments a
      LEFT JOIN users u ON a.user_id = u.id
      WHERE a.salon_id = $1
    `;
    const params = [salonId];

    if (req.query.status) {
      query += ' AND a.status = $2';
      params.push(req.query.status);
    }

    if (req.query.date) {
      query += ' AND a.scheduled_at::date = $3';
      params.push(req.query.date);
    }

    query += ' ORDER BY a.scheduled_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/v1/appointments', async (req, res) => {
  try {
    const {
      salonId,
      userId,
      clientName,
      clientPhone,
      clientEmail,
      serviceId,
      scheduledAt,
      notes,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO appointments (salon_id, user_id, client_name, client_phone, client_email, service_id, scheduled_at, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'scheduled')
       RETURNING id, salon_id, user_id, client_name, client_phone, client_email, service_id, status, scheduled_at, created_at`,
      [salonId, userId, clientName, clientPhone, clientEmail, serviceId, scheduledAt, notes]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/v1/appointments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, started_at, completed_at, notes } = req.body;

    const result = await pool.query(
      `UPDATE appointments 
       SET status = $1, started_at = $2, completed_at = $3, notes = $4, updated_at = NOW()
       WHERE id = $5
       RETURNING id, salon_id, user_id, client_name, client_phone, client_email, service_id, status, scheduled_at, started_at, completed_at, notes`,
      [status, started_at, completed_at, notes, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Appointments_Attendants routes
app.post('/api/v1/appointments-attendants', async (req, res) => {
  try {
    const { appointment_id, user_id, role_at_appointment } = req.body;

    const result = await pool.query(
      'INSERT INTO appointments_attendants (appointment_id, user_id, role_at_appointment) VALUES ($1, $2, $3) RETURNING *',
      [appointment_id, user_id, role_at_appointment]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/v1/appointments-attendants/:appointment_id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT aa.id, aa.appointment_id, aa.user_id, aa.role_at_appointment, u.name as attendant_name, u.role as user_role FROM appointments_attendants aa LEFT JOIN users u ON aa.user_id = u.id WHERE aa.appointment_id = $1',
      [req.params.appointment_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ========================================
// Start Server
// ========================================
app.listen(port, () => {
  console.log(`🚀 API running on port ${port}`);
  console.log(`📚 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;