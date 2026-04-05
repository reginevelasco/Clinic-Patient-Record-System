-- Create the database
CREATE DATABASE IF NOT EXISTS clinic_db;
USE clinic_db;

-- 1. Patients Table
CREATE TABLE IF NOT EXISTS PATIENTS (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    dob DATE,
    phone VARCHAR(20),
    email VARCHAR(100)
);

-- 2. Doctors Table
CREATE TABLE IF NOT EXISTS DOCTORS (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100),
    license_number VARCHAR(50) UNIQUE
);

-- 3. Appointments Table
CREATE TABLE IF NOT EXISTS APPOINTMENTS (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT,
    doctor_id INT,
    appointment_datetime DATETIME,
    status VARCHAR(50) DEFAULT 'Scheduled',
    FOREIGN KEY (patient_id) REFERENCES PATIENTS(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES DOCTORS(doctor_id) ON DELETE SET NULL
);

-- 4. Medical Records Table
CREATE TABLE IF NOT EXISTS MEDICAL_RECORDS (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT UNIQUE,
    patient_id INT,
    doctor_id INT,
    diagnosis VARCHAR(255),
    vitals VARCHAR(255),
    notes TEXT,
    FOREIGN KEY (appointment_id) REFERENCES APPOINTMENTS(appointment_id) ON DELETE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES PATIENTS(patient_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES DOCTORS(doctor_id) ON DELETE SET NULL
);

-- 5. Prescriptions Table
CREATE TABLE IF NOT EXISTS PRESCRIPTIONS (
    prescription_id INT AUTO_INCREMENT PRIMARY KEY,
    record_id INT,
    medication_name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    FOREIGN KEY (record_id) REFERENCES MEDICAL_RECORDS(record_id) ON DELETE CASCADE
);

-- 6. Billing Table
CREATE TABLE IF NOT EXISTS BILLING (
    invoice_id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT UNIQUE,
    total_amount DECIMAL(10, 2),
    status VARCHAR(50) DEFAULT 'Pending',
    FOREIGN KEY (appointment_id) REFERENCES APPOINTMENTS(appointment_id) ON DELETE CASCADE
);

-- Seed Initial Data
INSERT INTO PATIENTS (first_name, last_name, dob, phone, email) VALUES
('John', 'Doe', '1985-05-15', '555-0101', 'john.doe@example.com'),
('Jane', 'Smith', '1990-08-22', '555-0102', 'jane.smith@example.com'),
('Robert', 'Wilson', '1975-11-30', '555-0103', 'robert.w@example.com');

INSERT INTO DOCTORS (first_name, last_name, specialization, license_number) VALUES
('Alice', 'Brown', 'Cardiology', 'DOC12345'),
('Charlie', 'Davis', 'Pediatrics', 'DOC67890');

INSERT INTO APPOINTMENTS (patient_id, doctor_id, appointment_datetime, status) VALUES
(1, 1, '2023-10-25 10:00:00', 'Scheduled'),
(2, 2, '2023-10-25 11:30:00', 'Completed');

INSERT INTO MEDICAL_RECORDS (appointment_id, patient_id, doctor_id, diagnosis, vitals, notes) VALUES
(2, 2, 2, 'Mild Fever', 'Temp: 100.2F, BP: 120/80', 'Patient advised to rest and take fluids.');

INSERT INTO PRESCRIPTIONS (record_id, medication_name, dosage, frequency) VALUES
(1, 'Paracetamol', '500mg', 'Twice a day');

INSERT INTO BILLING (appointment_id, total_amount, status) VALUES
(2, 150.00, 'Paid');
