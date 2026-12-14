console.log("Welcome to Hospital Management System");
let patients = [
    {
        id: 1,
        name: "Rahul",
        age: 30,
        disease: "Fever",
        status: "Admitted"
    },
    {
        id: 2,
        name: "Pooja",
        age: 25,
        disease: "Cold",
        status: "Discharged"
    },
    {
        id: 3,
        name: "Amit",
        age: 40,
        disease: "Diabetes",
        status: "Admitted"
    }
];

// 1. Display all patients
console.log("ALL PATIENTS");

patients.forEach((patient) => {
    console.log(patient.name, patient.disease);
});

// 2. Search patient by ID
let searchPatient = patients.find((patient) => {
    return patient.id === 2;
});

console.log("SEARCH PATIENT:", searchPatient);

// 3. Update patient status
let patientToUpdate = patients.find((patient) => {
    return patient.id === 2;
});

if (patientToUpdate) {
    patientToUpdate.status = "Admitted";
}

console.log("UPDATED PATIENTS:", patients);

// 4. Filter admitted patients
let admittedPatients = patients.filter((patient) => {
    return patient.status === "Admitted";
});

console.log("ADMITTED PATIENTS:", admittedPatients);

// 5. Get patient names
let patientNames = patients.map((patient) => {
    return patient.name;
});

console.log("PATIENT NAMES:", patientNames);
