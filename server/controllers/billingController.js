const pool = require('../config/db');

const billingController = {
    async getAllBills(req, res) {
        try {
            const [rows] = await pool.query(`
                SELECT b.*, p.first_name AS patient_first, p.last_name AS patient_last, a.appointment_datetime
                FROM BILLING b
                JOIN APPOINTMENTS a ON b.appointment_id = a.appointment_id
                JOIN PATIENTS p ON a.patient_id = p.patient_id
            `);
            res.json(rows);
        } catch (error) {
            console.error('Error fetching billing records:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async createBill(req, res) {
        const { appointment_id, total_amount, status } = req.body;
        
        if (!appointment_id || total_amount === undefined) {
            return res.status(400).json({ error: 'Appointment ID and total amount are required' });
        }

        try {
            const [result] = await pool.query(
                'INSERT INTO BILLING (appointment_id, total_amount, status) VALUES (?, ?, ?)',
                [appointment_id, total_amount, status || 'Pending']
            );
            res.status(201).json({ 
                invoice_id: result.insertId,
                message: 'Billing record created successfully' 
            });
        } catch (error) {
            console.error('Error creating billing record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async getBillById(req, res) {
        const { id } = req.params;
        try {
            const [rows] = await pool.query(`
                SELECT b.*, p.first_name AS patient_first, p.last_name AS patient_last, a.appointment_datetime
                FROM BILLING b
                JOIN APPOINTMENTS a ON b.appointment_id = a.appointment_id
                JOIN PATIENTS p ON a.patient_id = p.patient_id
                WHERE b.invoice_id = ?
            `, [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'Billing record not found' });
            }
            res.json(rows[0]);
        } catch (error) {
            console.error('Error fetching billing record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async updateBill(req, res) {
        const { id } = req.params;
        const { total_amount, status } = req.body;
        try {
            const [result] = await pool.query(
                'UPDATE BILLING SET total_amount = ?, status = ? WHERE invoice_id = ?',
                [total_amount, status, id]
            );
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Billing record not found' });
            }
            res.json({ message: 'Billing record updated successfully' });
        } catch (error) {
            console.error('Error updating billing record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    async deleteBill(req, res) {
        const { id } = req.params;
        try {
            const [result] = await pool.query('DELETE FROM BILLING WHERE invoice_id = ?', [id]);
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Billing record not found' });
            }
            res.json({ message: 'Billing record deleted successfully' });
        } catch (error) {
            console.error('Error deleting billing record:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};

module.exports = billingController;
