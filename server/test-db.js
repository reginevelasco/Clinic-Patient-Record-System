const pool = require('./config/db');

async function testConnection() {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        console.log('Connection test successful, result:', rows[0].result);
        const [patients] = await pool.query('SELECT COUNT(*) as count FROM PATIENTS');
        console.log('Patients count:', patients[0].count);
    } catch (error) {
        console.error('Connection test failed:', error);
    } finally {
        await pool.end();
    }
}

testConnection();
