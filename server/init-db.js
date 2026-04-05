const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function initializeDatabase() {
    // Create a temporary connection without specifying a database to ensure the DB exists
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS
    });

    try {
        console.log('Starting database initialization...');
        
        // 1. Create database if it doesn't exist
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        await connection.query(`USE ${process.env.DB_NAME}`);

        // 2. Load and execute schema
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Split the schema into individual statements, ignoring the CREATE DATABASE/USE part if already handled
        const statements = schema
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.toUpperCase().startsWith('CREATE DATABASE') && !s.toUpperCase().startsWith('USE '));

        for (const statement of statements) {
            await connection.query(statement);
        }

        console.log('Tables initialized successfully!');

        // 3. Seed initial data if PATIENTS table is empty
        const [patients] = await connection.query('SELECT COUNT(*) as count FROM PATIENTS');
        if (patients[0].count === 0) {
            console.log('Seeding initial data...');
            await connection.query(`
                INSERT INTO PATIENTS (first_name, last_name, dob, phone, email) VALUES
                ('John', 'Doe', '1985-05-15', '555-0101', 'john.doe@example.com'),
                ('Jane', 'Smith', '1990-08-22', '555-0102', 'jane.smith@example.com'),
                ('Robert', 'Wilson', '1975-11-30', '555-0103', 'robert.w@example.com');
            `);
            
            await connection.query(`
                INSERT INTO DOCTORS (first_name, last_name, specialization, license_number) VALUES
                ('Alice', 'Brown', 'Cardiology', 'DOC12345'),
                ('Charlie', 'Davis', 'Pediatrics', 'DOC67890');
            `);
            console.log('Seed data added successfully!');
        }

        console.log('Database initialization complete!');

    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        await connection.end();
    }
}

initializeDatabase();
