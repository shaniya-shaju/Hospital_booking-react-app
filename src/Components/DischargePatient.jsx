import React from 'react'
import Navigation from './Navigation'


const DischargePatient = () => {
  return (
    <div>
        <Navigation />
     

      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">

            <div className="card shadow">
              <div className="card-header bg-danger text-white text-center">
                <h3>Discharge Patient</h3>
              </div>

              <div className="card-body">

                <div className="mb-3">
                  <label className="form-label">Patient ID</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Patient ID"
                  />
                </div>

                <div className="text-center">
                  <button className="btn btn-danger">
                    Discharge
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default DischargePatient