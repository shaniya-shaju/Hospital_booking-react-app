
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'

const PatientView = () => {

    const [patients, setPatients] = useState([])

    const fetchData = () => {
        axios
            .get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/hospital-data.json")
            .then((response) => {
                setPatients(response.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
            <Navigation />

            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">
                        <h2 className="text-center mb-4">Patient Details</h2>
                    </div>
                </div>

                <div className="row g-4">
                    {patients.map((value, index) => (
                        <div
                            className="col-12 col-sm-6 col-md-6 col-lg-4"
                            key={index}
                        >
                            <div className="card h-100 shadow">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {value.patientName}
                                    </h5>

                                    <p><strong>Patient ID:</strong> {value.patientId}</p>
                                    <p><strong>Age:</strong> {value.age}</p>
                                    <p><strong>Gender:</strong> {value.gender}</p>
                                    <p><strong>Blood Group:</strong> {value.bloodGroup}</p>
                                    <p><strong>Disease:</strong> {value.disease}</p>
                                    <p><strong>Doctor:</strong> {value.doctorAssigned}</p>
                                    <p><strong>Room No:</strong> {value.roomNumber}</p>
                                    <p><strong>Admission Date:</strong> {value.admissionDate}</p>

                                    <button className="btn btn-primary w-100">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default PatientView