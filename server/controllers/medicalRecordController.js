const pool = require('../config/db');

const medicalRecordController = {
    async getAllRecords(req, res) {
        try {
            const [rows] = await pool.query(`
                SELECT m.*, p.first_name AS patient_first, p.last_name AS patient_last, 
                       d.first_name AS doctor_first, d.last_name AS doctor_last
                FROM MEDICAL_RECORDS m
                JOIN PATIENTS p ON m.patient_id = p.patient_id
                JOIN DOCTORS d ON m.doctor_id = d.doctor_id
            `);
            res.json(rows);
        } catch (error) {
            console.error('Error fetching medical records:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async createRecord(req, res) {
        const { appointment_id, patient_id, doctor_id, diagnosis, vitals, notes } = req.body;
        
        if (!appointment_id || !patient_id || !doctor_id) {
            return res.status(400).json({ error: 'Appointment, patient, and doctor are required' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO MEDICAL_RECORDS (appointment_id, patient_id, doctor_id, diagnosis, vitals, notes) VALUES (?, ?, ?, ?, ?, ?)',
                [appointment_id, patient_id, doctor_id, diagnosis, vitals, notes]
            );
            res.status(201).json({ 
                record_id: result.insertId,
                message: 'Medical record created successfully' 
            });
        } catch (error) {
            console.error('Error creating medical record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getRecordById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query(`
                SELECT m.*, p.first_name AS patient_first, p.last_name AS patient_last, 
                       d.first_name AS doctor_first, d.last_name AS doctor_last
                FROM MEDICAL_RECORDS m
                JOIN PATIENTS p ON m.patient_id = p.patient_id
                JOIN DOCTORS d ON m.doctor_id = d.doctor_id
                WHERE m.record_id = ?
            `, [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Medical record not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching medical record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updateRecord(req, res) {
        const { id } = req.params;
        const { diagnosis, vitals, notes } = req.body;
        try {
            const [result] = await pool.query(
                'UPDATE MEDICAL_RECORDS SET diagnosis = ?, vitals = ?, notes = ? WHERE record_id = ?',
                [diagnosis, vitals, notes, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Medical record not found' });
            }
            res.json({ message: 'Medical record updated successfully' });
        } catch (error) {
            console.error('Error updating medical record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deleteRecord(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM MEDICAL_RECORDS WHERE record_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Medical record not found' });
            }
            res.json({ message: 'Medical record deleted successfully' });
        } catch (error) {
            console.error('Error deleting medical record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = medicalRecordController;
