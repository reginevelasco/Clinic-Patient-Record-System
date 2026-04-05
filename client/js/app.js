import { patientApi, doctorApi, appointmentApi, medicalRecordApi, prescriptionApi, billingApi } from './api.js';

// DOM Elements
const sections = document.querySelectorAll('.content-section');
const navLinks = document.querySelectorAll('.nav-links li');
const sectionTitle = document.getElementById('section-title');

// Forms
const patientForm = document.getElementById('patient-form');
const doctorForm = document.getElementById('doctor-form');
const appointmentForm = document.getElementById('appointment-form');
const medicalRecordForm = document.getElementById('medical-record-form');
const prescriptionForm = document.getElementById('prescription-form');
const billingForm = document.getElementById('billing-form');

// Lists
const patientList = document.getElementById('patient-list');
const doctorList = document.getElementById('doctor-list');
const appointmentList = document.getElementById('appointment-list');
const medicalRecordList = document.getElementById('medical-record-list');
const prescriptionList = document.getElementById('prescription-list');
const billingList = document.getElementById('billing-list');

// Search Inputs
const patientSearch = document.getElementById('patient-search');
const doctorSearch = document.getElementById('doctor-search');
const appointmentSearch = document.getElementById('appointment-search');
const medicalRecordSearch = document.getElementById('medical-record-search');
const prescriptionSearch = document.getElementById('prescription-search');
const billingSearch = document.getElementById('billing-search');

// Data Stores
let allPatients = [];
let allDoctors = [];
let allAppointments = [];
let allMedicalRecords = [];
let allPrescriptions = [];
let allBilling = [];

// Selects
const aptPatientSelect = document.getElementById('apt_patient_id');
const aptDoctorSelect = document.getElementById('apt_doctor_id');
const mrAppointmentSelect = document.getElementById('mr_appointment_id');
const prRecordSelect = document.getElementById('pr_record_id');
const billAppointmentSelect = document.getElementById('bill_appointment_id');

// Navigation Logic
navLinks.forEach(link => {
    link.onclick = () => {
        const targetSection = link.getAttribute('data-section');
        
        // Update Nav
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Update Sections
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(`${targetSection}-section`).classList.add('active');

        // Update Title
        sectionTitle.innerText = link.innerText.trim() + ' Records';

        // Reset Forms and Search
        resetPatientForm();
        resetDoctorForm();
        resetAppointmentForm();
        resetMedicalRecordForm();
        resetPrescriptionForm();
        resetBillingForm();
        if(patientSearch) patientSearch.value = '';
        if(doctorSearch) doctorSearch.value = '';
        if(appointmentSearch) appointmentSearch.value = '';
        if(medicalRecordSearch) medicalRecordSearch.value = '';
        if(prescriptionSearch) prescriptionSearch.value = '';
        if(billingSearch) billingSearch.value = '';

        // Load Data
        loadDataForSection(targetSection);
    };
});

async function loadDataForSection(section) {
    switch(section) {
        case 'patients': loadPatients(); break;
        case 'doctors': loadDoctors(); break;
        case 'appointments': loadAppointments(); break;
        case 'medical-records': loadMedicalRecords(); break;
        case 'prescriptions': loadPrescriptions(); break;
        case 'billing': loadBilling(); break;
    }
}

// --- PATIENTS ---
async function loadPatients() {
    try {
        allPatients = await patientApi.getAll();
        renderPatients(allPatients);
    } catch (err) { 
        console.error(err);
        patientList.innerHTML = `<tr><td colspan="5" style="text-align:center; color:red;">
            Failed to load patients. <br>
            <small>Error: ${err.message}</small><br>
            Please make sure the server is running on http://127.0.0.1:5000
        </td></tr>`;
    }
}

function renderPatients(patients) {
    patientList.innerHTML = '';
    patients.forEach(patient => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${patient.first_name} ${patient.last_name}</td>
            <td>${patient.dob ? new Date(patient.dob).toISOString().split('T')[0] : 'N/A'}</td>
            <td>${patient.phone || 'N/A'}</td>
            <td>${patient.email || 'N/A'}</td>
            <td>
                <button class="btn-edit" data-id="${patient.patient_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${patient.patient_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        patientList.appendChild(row);
    });

    // Edit Event
    patientList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const patient = await patientApi.getById(btn.dataset.id);
                document.getElementById('patient_id').value = patient.patient_id;
                document.getElementById('first_name').value = patient.first_name;
                document.getElementById('last_name').value = patient.last_name;
                document.getElementById('dob').value = patient.dob ? new Date(patient.dob).toISOString().split('T')[0] : '';
                document.getElementById('phone').value = patient.phone || '';
                document.getElementById('email').value = patient.email || '';
                
                document.getElementById('patient-form-title').innerText = 'Edit Patient';
                document.getElementById('patient-submit-btn').innerText = 'Update Patient';
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading patient data: ' + err.message);
            }
        };
    });

    // Delete Event
    patientList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this patient?')) {
                try {
                    await patientApi.delete(btn.dataset.id);
                    loadPatients();
                } catch (err) {
                    alert('Error deleting patient: ' + err.message);
                }
            }
        };
    });
}

patientSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allPatients.filter(p => 
        p.first_name.toLowerCase().includes(term) || 
        p.last_name.toLowerCase().includes(term) ||
        (p.email && p.email.toLowerCase().includes(term)) ||
        (p.phone && p.phone.includes(term))
    );
    renderPatients(filtered);
};

patientForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('patient_id').value;
    const data = {
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value,
        dob: document.getElementById('dob').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };
    try {
        if (id) {
            await patientApi.update(id, data);
        } else {
            await patientApi.create(data);
        }
        resetPatientForm();
        loadPatients();
    } catch (err) {
        alert('Error saving patient: ' + err.message);
    }
};

function resetPatientForm() {
    patientForm.reset();
    document.getElementById('patient_id').value = '';
    document.getElementById('patient-form-title').innerText = 'Add New Patient';
    document.getElementById('patient-submit-btn').innerText = 'Add Patient';
}

// --- DOCTORS ---
async function loadDoctors() {
    try {
        allDoctors = await doctorApi.getAll();
        renderDoctors(allDoctors);
    } catch (err) { 
        console.error(err);
        doctorList.innerHTML = '<tr><td colspan="4" style="text-align:center; color:red;">Failed to load doctors.</td></tr>';
    }
}

function renderDoctors(doctors) {
    doctorList.innerHTML = '';
    doctors.forEach(doc => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${doc.first_name} ${doc.last_name}</td>
            <td>${doc.specialization || 'N/A'}</td>
            <td>${doc.license_number || 'N/A'}</td>
            <td>
                <button class="btn-edit" data-id="${doc.doctor_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${doc.doctor_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        doctorList.appendChild(row);
    });

    // Edit Event
    doctorList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const doc = await doctorApi.getById(btn.dataset.id);
                document.getElementById('doctor_id').value = doc.doctor_id;
                document.getElementById('doc_first_name').value = doc.first_name;
                document.getElementById('doc_last_name').value = doc.last_name;
                document.getElementById('specialization').value = doc.specialization || '';
                document.getElementById('license_number').value = doc.license_number || '';

                document.getElementById('doctor-form-title').innerText = 'Edit Doctor';
                document.getElementById('doctor-submit-btn').innerText = 'Update Doctor';

                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading doctor data: ' + err.message);
            }
        };
    });

    doctorList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this doctor?')) {
                try {
                    await doctorApi.delete(btn.dataset.id);
                    loadDoctors();
                } catch (err) {
                    alert('Error deleting doctor: ' + err.message);
                }
            }
        };
    });
}

doctorSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allDoctors.filter(d => 
        d.first_name.toLowerCase().includes(term) || 
        d.last_name.toLowerCase().includes(term) ||
        (d.specialization && d.specialization.toLowerCase().includes(term)) ||
        (d.license_number && d.license_number.toLowerCase().includes(term))
    );
    renderDoctors(filtered);
};

doctorForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('doctor_id').value;
    const data = {
        first_name: document.getElementById('doc_first_name').value,
        last_name: document.getElementById('doc_last_name').value,
        specialization: document.getElementById('specialization').value,
        license_number: document.getElementById('license_number').value
    };
    try {
        if (id) {
            await doctorApi.update(id, data);
        } else {
            await doctorApi.create(data);
        }
        resetDoctorForm();
        loadDoctors();
    } catch (err) {
        alert('Error saving doctor: ' + err.message);
    }
};

function resetDoctorForm() {
    doctorForm.reset();
    document.getElementById('doctor_id').value = '';
    document.getElementById('doctor-form-title').innerText = 'Add New Doctor';
    document.getElementById('doctor-submit-btn').innerText = 'Add Doctor';
}

// --- APPOINTMENTS ---
async function loadAppointments() {
    try {
        // Load lists for selects
        const [patients, doctors, appointments] = await Promise.all([
            patientApi.getAll(),
            doctorApi.getAll(),
            appointmentApi.getAll()
        ]);

        allAppointments = appointments;

        // Populate Patient Select
        aptPatientSelect.innerHTML = '<option value="">Select Patient</option>';
        patients.forEach(p => {
            aptPatientSelect.innerHTML += `<option value="${p.patient_id}">${p.first_name} ${p.last_name}</option>`;
        });

        // Populate Doctor Select
        aptDoctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        doctors.forEach(d => {
            aptDoctorSelect.innerHTML += `<option value="${d.doctor_id}">${d.first_name} ${d.last_name}</option>`;
        });

        renderAppointments(allAppointments);
    } catch (err) { 
        console.error(err);
        appointmentList.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Failed to load appointments.</td></tr>';
    }
}

function renderAppointments(appointments) {
    // Populate Appointments Table
    appointmentList.innerHTML = '';
    appointments.forEach(a => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${a.patient_first} ${a.patient_last}</td>
            <td>${a.doctor_first} ${a.doctor_last}</td>
            <td>${new Date(a.appointment_datetime).toLocaleString()}</td>
            <td><span class="status-badge ${a.status.toLowerCase()}">${a.status}</span></td>
            <td>
                <button class="btn-edit" data-id="${a.appointment_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${a.appointment_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        appointmentList.appendChild(row);
    });

    // Edit Event
    appointmentList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const apt = await appointmentApi.getById(btn.dataset.id);
                document.getElementById('appointment_id').value = apt.appointment_id;
                aptPatientSelect.value = apt.patient_id;
                aptDoctorSelect.value = apt.doctor_id;
                
                // Format datetime-local (YYYY-MM-DDTHH:mm)
                const dt = new Date(apt.appointment_datetime);
                dt.setMinutes(dt.getMinutes() - dt.getTimezoneOffset());
                document.getElementById('appointment_datetime').value = dt.toISOString().slice(0, 16);
                
                document.getElementById('status').value = apt.status;

                document.getElementById('appointment-form-title').innerText = 'Edit Appointment';
                document.getElementById('appointment-submit-btn').innerText = 'Update Appointment';

                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading appointment data: ' + err.message);
            }
        };
    });

    appointmentList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this appointment?')) {
                try {
                    await appointmentApi.delete(btn.dataset.id);
                    loadAppointments();
                } catch (err) {
                    alert('Error deleting appointment: ' + err.message);
                }
            }
        };
    });
}

appointmentSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allAppointments.filter(a => 
        a.patient_first.toLowerCase().includes(term) || 
        a.patient_last.toLowerCase().includes(term) ||
        a.doctor_first.toLowerCase().includes(term) || 
        a.doctor_last.toLowerCase().includes(term) ||
        a.status.toLowerCase().includes(term)
    );
    renderAppointments(filtered);
};

appointmentForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('appointment_id').value;
    const data = {
        patient_id: aptPatientSelect.value,
        doctor_id: aptDoctorSelect.value,
        appointment_datetime: document.getElementById('appointment_datetime').value,
        status: document.getElementById('status').value
    };
    try {
        if (id) {
            await appointmentApi.update(id, data);
        } else {
            await appointmentApi.create(data);
        }
        resetAppointmentForm();
        loadAppointments();
    } catch (err) {
        alert('Error saving appointment: ' + err.message);
    }
};

function resetAppointmentForm() {
    appointmentForm.reset();
    document.getElementById('appointment_id').value = '';
    document.getElementById('appointment-form-title').innerText = 'Schedule Appointment';
    document.getElementById('appointment-submit-btn').innerText = 'Schedule';
}

// --- MEDICAL RECORDS ---
async function loadMedicalRecords() {
    try {
        const [appointments, records] = await Promise.all([
            appointmentApi.getAll(),
            medicalRecordApi.getAll()
        ]);
        allMedicalRecords = records;
        
        mrAppointmentSelect.innerHTML = '<option value="">Select Appointment</option>';
        appointments.forEach(a => {
            mrAppointmentSelect.innerHTML += `<option value="${a.appointment_id}">${a.patient_first} ${a.patient_last} - ${new Date(a.appointment_datetime).toLocaleDateString()}</option>`;
        });

        renderMedicalRecords(allMedicalRecords);
    } catch (err) {
        console.error(err);
        medicalRecordList.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Failed to load medical records.</td></tr>';
    }
}

function renderMedicalRecords(records) {
    medicalRecordList.innerHTML = '';
    records.forEach(r => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${r.patient_first} ${r.patient_last}</td>
            <td>${r.doctor_first} ${r.doctor_last}</td>
            <td>${r.diagnosis || 'N/A'}</td>
            <td>${r.vitals || 'N/A'}</td>
            <td>
                <button class="btn-edit" data-id="${r.record_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${r.record_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        medicalRecordList.appendChild(row);
    });

    medicalRecordList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const record = await medicalRecordApi.getById(btn.dataset.id);
                document.getElementById('record_id').value = record.record_id;
                mrAppointmentSelect.value = record.appointment_id;
                document.getElementById('diagnosis').value = record.diagnosis || '';
                document.getElementById('vitals').value = record.vitals || '';
                document.getElementById('notes').value = record.notes || '';
                
                document.getElementById('medical-record-form-title').innerText = 'Edit Medical Record';
                document.getElementById('medical-record-submit-btn').innerText = 'Update Record';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading record: ' + err.message);
            }
        };
    });

    medicalRecordList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this record?')) {
                try {
                    await medicalRecordApi.delete(btn.dataset.id);
                    loadMedicalRecords();
                } catch (err) {
                    alert('Error deleting record: ' + err.message);
                }
            }
        };
    });
}

medicalRecordSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allMedicalRecords.filter(r => 
        r.patient_first.toLowerCase().includes(term) || 
        r.patient_last.toLowerCase().includes(term) ||
        (r.diagnosis && r.diagnosis.toLowerCase().includes(term))
    );
    renderMedicalRecords(filtered);
};

medicalRecordForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('record_id').value;
    const appointment_id = mrAppointmentSelect.value;
    
    // Find patient_id and doctor_id from appointment
    const appointment = (await appointmentApi.getAll()).find(a => a.appointment_id == appointment_id);
    
    const data = {
        appointment_id,
        patient_id: appointment.patient_id,
        doctor_id: appointment.doctor_id,
        diagnosis: document.getElementById('diagnosis').value,
        vitals: document.getElementById('vitals').value,
        notes: document.getElementById('notes').value
    };

    try {
        if (id) {
            await medicalRecordApi.update(id, data);
        } else {
            await medicalRecordApi.create(data);
        }
        resetMedicalRecordForm();
        loadMedicalRecords();
    } catch (err) {
        alert('Error saving record: ' + err.message);
    }
};

function resetMedicalRecordForm() {
    medicalRecordForm.reset();
    document.getElementById('record_id').value = '';
    document.getElementById('medical-record-form-title').innerText = 'Add Medical Record';
    document.getElementById('medical-record-submit-btn').innerText = 'Add Record';
}

// --- PRESCRIPTIONS ---
async function loadPrescriptions() {
    try {
        const [records, prescriptions] = await Promise.all([
            medicalRecordApi.getAll(),
            prescriptionApi.getAll()
        ]);
        allPrescriptions = prescriptions;

        prRecordSelect.innerHTML = '<option value="">Select Medical Record</option>';
        records.forEach(r => {
            prRecordSelect.innerHTML += `<option value="${r.record_id}">${r.patient_first} ${r.patient_last} - ${r.diagnosis}</option>`;
        });

        renderPrescriptions(allPrescriptions);
    } catch (err) {
        console.error(err);
        prescriptionList.innerHTML = '<tr><td colspan="6" style="text-align:center; color:red;">Failed to load prescriptions.</td></tr>';
    }
}

function renderPrescriptions(prescriptions) {
    prescriptionList.innerHTML = '';
    prescriptions.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${p.patient_first} ${p.patient_last}</td>
            <td>${p.diagnosis}</td>
            <td>${p.medication_name}</td>
            <td>${p.dosage || 'N/A'}</td>
            <td>${p.frequency || 'N/A'}</td>
            <td>
                <button class="btn-edit" data-id="${p.prescription_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${p.prescription_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        prescriptionList.appendChild(row);
    });

    prescriptionList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const p = await prescriptionApi.getById(btn.dataset.id);
                document.getElementById('prescription_id').value = p.prescription_id;
                prRecordSelect.value = p.record_id;
                document.getElementById('medication_name').value = p.medication_name;
                document.getElementById('dosage').value = p.dosage || '';
                document.getElementById('frequency').value = p.frequency || '';
                
                document.getElementById('prescription-form-title').innerText = 'Edit Prescription';
                document.getElementById('prescription-submit-btn').innerText = 'Update Prescription';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading prescription: ' + err.message);
            }
        };
    });

    prescriptionList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this prescription?')) {
                try {
                    await prescriptionApi.delete(btn.dataset.id);
                    loadPrescriptions();
                } catch (err) {
                    alert('Error deleting prescription: ' + err.message);
                }
            }
        };
    });
}

prescriptionSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allPrescriptions.filter(p => 
        p.patient_first.toLowerCase().includes(term) || 
        p.patient_last.toLowerCase().includes(term) ||
        p.medication_name.toLowerCase().includes(term) ||
        p.diagnosis.toLowerCase().includes(term)
    );
    renderPrescriptions(filtered);
};

prescriptionForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('prescription_id').value;
    const data = {
        record_id: prRecordSelect.value,
        medication_name: document.getElementById('medication_name').value,
        dosage: document.getElementById('dosage').value,
        frequency: document.getElementById('frequency').value
    };
    try {
        if (id) {
            await prescriptionApi.update(id, data);
        } else {
            await prescriptionApi.create(data);
        }
        resetPrescriptionForm();
        loadPrescriptions();
    } catch (err) {
        alert('Error saving prescription: ' + err.message);
    }
};

function resetPrescriptionForm() {
    prescriptionForm.reset();
    document.getElementById('prescription_id').value = '';
    document.getElementById('prescription-form-title').innerText = 'Add Prescription';
    document.getElementById('prescription-submit-btn').innerText = 'Add Prescription';
}

// --- BILLING ---
async function loadBilling() {
    try {
        const [appointments, billing] = await Promise.all([
            appointmentApi.getAll(),
            billingApi.getAll()
        ]);
        allBilling = billing;

        billAppointmentSelect.innerHTML = '<option value="">Select Appointment</option>';
        appointments.forEach(a => {
            billAppointmentSelect.innerHTML += `<option value="${a.appointment_id}">${a.patient_first} ${a.patient_last} - ${new Date(a.appointment_datetime).toLocaleDateString()}</option>`;
        });

        renderBilling(allBilling);
    } catch (err) {
        console.error(err);
        billingList.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Failed to load billing records.</td></tr>';
    }
}

function renderBilling(billing) {
    billingList.innerHTML = '';
    billing.forEach(b => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${b.patient_first} ${b.patient_last}</td>
            <td>${new Date(b.appointment_datetime).toLocaleDateString()}</td>
            <td>$${parseFloat(b.total_amount).toFixed(2)}</td>
            <td><span class="status-badge ${b.status.toLowerCase().replace(' ', '-')}">${b.status}</span></td>
            <td>
                <button class="btn-edit" data-id="${b.invoice_id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" data-id="${b.invoice_id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        billingList.appendChild(row);
    });

    billingList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = async () => {
            try {
                const b = await billingApi.getById(btn.dataset.id);
                document.getElementById('invoice_id').value = b.invoice_id;
                billAppointmentSelect.value = b.appointment_id;
                document.getElementById('total_amount').value = b.total_amount;
                document.getElementById('bill_status').value = b.status;
                
                document.getElementById('billing-form-title').innerText = 'Edit Invoice';
                document.getElementById('billing-submit-btn').innerText = 'Update Invoice';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                alert('Error loading invoice: ' + err.message);
            }
        };
    });

    billingList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = async () => {
            if(confirm('Delete this invoice?')) {
                try {
                    await billingApi.delete(btn.dataset.id);
                    loadBilling();
                } catch (err) {
                    alert('Error deleting invoice: ' + err.message);
                }
            }
        };
    });
}

billingSearch.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allBilling.filter(b => 
        b.patient_first.toLowerCase().includes(term) || 
        b.patient_last.toLowerCase().includes(term) ||
        b.status.toLowerCase().includes(term)
    );
    renderBilling(filtered);
};

billingForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('invoice_id').value;
    const data = {
        appointment_id: billAppointmentSelect.value,
        total_amount: document.getElementById('total_amount').value,
        status: document.getElementById('bill_status').value
    };
    try {
        if (id) {
            await billingApi.update(id, data);
        } else {
            await billingApi.create(data);
        }
        resetBillingForm();
        loadBilling();
    } catch (err) {
        alert('Error saving invoice: ' + err.message);
    }
};

function resetBillingForm() {
    billingForm.reset();
    document.getElementById('invoice_id').value = '';
    document.getElementById('billing-form-title').innerText = 'Create Invoice';
    document.getElementById('billing-submit-btn').innerText = 'Create Invoice';
}

// Initial Load
loadPatients();
loadDoctors();
loadAppointments();
loadMedicalRecords();
loadPrescriptions();
loadBilling();
