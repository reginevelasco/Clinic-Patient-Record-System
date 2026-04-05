const pool = require('../config/db');

const prescriptionController = {
    async getAllPrescriptions(req, res) {
        try {
            const [rows] = await pool.query(`
                SELECT pr.*, m.diagnosis, p.first_name AS patient_first, p.last_name AS patient_last
                FROM PRESCRIPTIONS pr
                JOIN MEDICAL_RECORDS m ON pr.record_id = m.record_id
                JOIN PATIENTS p ON m.patient_id = p.patient_id
            `);
            res.json(rows);
        } catch (error) {
            console.error('Error fetching prescriptions:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async createPrescription(req, res) {
        const { record_id, medication_name, dosage, frequency } = req.body;
        
        if (!record_id || !medication_name) {
            return res.status(400).json({ error: 'Record ID and medication name are required' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO PRESCRIPTIONS (record_id, medication_name, dosage, frequency) VALUES (?, ?, ?, ?)',
                [record_id, medication_name, dosage, frequency]
            );
            res.status(201).json({ 
                prescription_id: result.insertId,
                message: 'Prescription created successfully' 
            });
        } catch (error) {
            console.error('Error creating prescription:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getPrescriptionById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query(`
                SELECT pr.*, m.diagnosis, p.first_name AS patient_first, p.last_name AS patient_last
                FROM PRESCRIPTIONS pr
                JOIN MEDICAL_RECORDS m ON pr.record_id = m.record_id
                JOIN PATIENTS p ON m.patient_id = p.patient_id
                WHERE pr.prescription_id = ?
            `, [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Prescription not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching prescription:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updatePrescription(req, res) {
        const { id } = req.params;
        const { medication_name, dosage, frequency } = req.body;
        try {
            const [result] = await pool.query(
                'UPDATE PRESCRIPTIONS SET medication_name = ?, dosage = ?, frequency = ? WHERE prescription_id = ?',
                [medication_name, dosage, frequency, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Prescription not found' });
            }
            res.json({ message: 'Prescription updated successfully' });
        } catch (error) {
            console.error('Error updating prescription:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deletePrescription(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM PRESCRIPTIONS WHERE prescription_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Prescription not found' });
            }
            res.json({ message: 'Prescription deleted successfully' });
        } catch (error) {
            console.error('Error deleting prescription:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = prescriptionController;
