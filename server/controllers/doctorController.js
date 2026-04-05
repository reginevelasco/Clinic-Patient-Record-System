const pool = require('../config/db');

const doctorController = {
    async getAllDoctors(req, res) {
        try {
            const [rows] = await pool.query('SELECT * FROM DOCTORS');
            res.json(rows);
        } catch (error) {
            console.error('Error fetching doctors:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async createDoctor(req, res) {
        const { first_name, last_name, specialization, license_number } = req.body;
        
        if (!first_name || !last_name) {
            return res.status(400).json({ error: 'First name and last name are required' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO DOCTORS (first_name, last_name, specialization, license_number) VALUES (?, ?, ?, ?)',
                [first_name, last_name, specialization, license_number]
            );
            res.status(201).json({ 
                doctor_id: result.insertId,
                message: 'Doctor created successfully' 
            });
        } catch (error) {
            console.error('Error creating doctor:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getDoctorById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query('SELECT * FROM DOCTORS WHERE doctor_id = ?', [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching doctor:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updateDoctor(req, res) {
        const { id } = req.params;
        const { first_name, last_name, specialization, license_number } = req.body;
        try {
            const [result] = await pool.query(
                'UPDATE DOCTORS SET first_name = ?, last_name = ?, specialization = ?, license_number = ? WHERE doctor_id = ?',
                [first_name, last_name, specialization, license_number, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            res.json({ message: 'Doctor updated successfully' });
        } catch (error) {
            console.error('Error updating doctor:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deleteDoctor(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM DOCTORS WHERE doctor_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            res.json({ message: 'Doctor deleted successfully' });
        } catch (error) {
            console.error('Error deleting doctor:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = doctorController;
