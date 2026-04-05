const pool = require('../config/db');

const patientController = {
    async getAllPatients(req, res) {
        try {
            const [rows] = await pool.query('SELECT * FROM PATIENTS');
            res.json(rows);
        } catch (error) {
            console.error('--- CONTROLLER ERROR ---');
            console.error(error);
            res.status(500).json({ 
                error: 'Internal Server Error',
                details: error.message 
            });
        }
    },

    async createPatient(req, res) {
        let { first_name, last_name, dob, phone, email } = req.body;
        
        if (!first_name || !last_name) {
            return res.status(400).json({ error: 'First name and last name are required' });
        }

        // Convert empty strings to null for optional fields
        dob = dob === '' ? null : dob;

        try {
            const [result] = await pool.query(
                'INSERT INTO PATIENTS (first_name, last_name, dob, phone, email) VALUES (?, ?, ?, ?, ?)',
                [first_name, last_name, dob, phone, email]
            );
            res.status(201).json({ 
                patient_id: result.insertId,
                message: 'Patient created successfully' 
            });
        } catch (error) {
            console.error('Error creating patient:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getPatientById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query('SELECT * FROM PATIENTS WHERE patient_id = ?', [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Patient not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching patient:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updatePatient(req, res) {
        const { id } = req.params;
        let { first_name, last_name, dob, phone, email } = req.body;
        
        // Convert empty strings to null
        dob = dob === '' ? null : dob;

        try {
            const [result] = await pool.query(
                'UPDATE PATIENTS SET first_name = ?, last_name = ?, dob = ?, phone = ?, email = ? WHERE patient_id = ?',
                [first_name, last_name, dob, phone, email, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Patient not found' });
            }
            res.json({ message: 'Patient updated successfully' });
        } catch (error) {
            console.error('Error updating patient:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deletePatient(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM PATIENTS WHERE patient_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Patient not found' });
            }
            res.json({ message: 'Patient deleted successfully' });
        } catch (error) {
            console.error('Error deleting patient:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = patientController;
