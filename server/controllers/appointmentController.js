const pool = require('../config/db');

const appointmentController = {
    async getAllAppointments(req, res) {
        try {
            const [rows] = await pool.query(`
                SELECT a.*, p.first_name AS patient_first, p.last_name AS patient_last, 
                       d.first_name AS doctor_first, d.last_name AS doctor_last
                FROM APPOINTMENTS a
                JOIN PATIENTS p ON a.patient_id = p.patient_id
                JOIN DOCTORS d ON a.doctor_id = d.doctor_id
            `);
            res.json(rows);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async createAppointment(req, res) {
        const { patient_id, doctor_id, appointment_datetime, status } = req.body;
        
        if (!patient_id || !doctor_id || !appointment_datetime) {
            return res.status(400).json({ error: 'Patient, doctor, and date/time are required' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO APPOINTMENTS (patient_id, doctor_id, appointment_datetime, status) VALUES (?, ?, ?, ?)',
                [patient_id, doctor_id, appointment_datetime, status || 'Scheduled']
            );
            res.status(201).json({ 
                appointment_id: result.insertId,
                message: 'Appointment created successfully' 
            });
        } catch (error) {
            console.error('Error creating appointment:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getAppointmentById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query(`
                SELECT a.*, p.first_name AS patient_first, p.last_name AS patient_last, 
                       d.first_name AS doctor_first, d.last_name AS doctor_last
                FROM APPOINTMENTS a
                JOIN PATIENTS p ON a.patient_id = p.patient_id
                JOIN DOCTORS d ON a.doctor_id = d.doctor_id
                WHERE a.appointment_id = ?
            `, [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Appointment not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching appointment:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updateAppointment(req, res) {
        const { id } = req.params;
        const { patient_id, doctor_id, appointment_datetime, status } = req.body;
        try {
            const [result] = await pool.query(
                'UPDATE APPOINTMENTS SET patient_id = ?, doctor_id = ?, appointment_datetime = ?, status = ? WHERE appointment_id = ?',
                [patient_id, doctor_id, appointment_datetime, status, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Appointment not found' });
            }
            res.json({ message: 'Appointment updated successfully' });
        } catch (error) {
            console.error('Error updating appointment:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deleteAppointment(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM APPOINTMENTS WHERE appointment_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Appointment not found' });
            }
            res.json({ message: 'Appointment deleted successfully' });
        } catch (error) {
            console.error('Error deleting appointment:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = appointmentController;
