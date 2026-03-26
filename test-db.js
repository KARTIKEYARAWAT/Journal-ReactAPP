const { Client } = require('pg');

const client = new Client({
  connectionString: "postgresql://neondb_owner:npg_mEK4XxvN6SQW@ep-spring-dream-amgimg0x-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require",
});

async function testConnection() {
  try {
    await client.connect();
    console.log('Successfully connected to the database');
    const res = await client.query('SELECT NOW()');
    console.log('Current time from DB:', res.rows[0]);
    await client.end();
  } catch (err) {
    console.error('Connection error:', err.message);
    process.exit(1);
  }
}

testConnection();
