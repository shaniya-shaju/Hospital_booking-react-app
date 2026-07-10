import React from 'react'
import Navigation from './Navigation'

const RegisterPatient = () => {
  return (
    <div>
        <Navigation />
        <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h3 className="text-center">Patient Registration</h3>
              </div>

              <div className="card-body">
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Patient ID</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Age</label>
                    <input type="number" className="form-control" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Gender</label>
                    <select className="form-select">
                      <option>Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Blood Group</label>
                    <select className="form-select">
                      <option>Select</option>
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                      <option>O+</option>
                      <option>O-</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Mobile Number</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Disease / Health Complaint</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Doctor Assigned</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Admission Date</label>
                    <input type="date" className="form-control" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Room Number</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Address</label>
                    <textarea
                      className="form-control"
                      rows="3"
                    ></textarea>
                  </div>

                  <div className="col-12 text-center mt-3">
                    <button className="btn btn-success btn-lg">
                      Register Patient
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPatient