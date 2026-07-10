import React from 'react'

const Navigation = () => {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#2a1b02" }}
      >
        <div className="container-fluid">
          <a className="navbar-brand text-white" href="#">HOSPITAL APP</a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <a className="nav-link text-white active" href="/">Add Patient</a>
              <a className="nav-link text-white" href="/search">Search Patient</a>
              <a className="nav-link text-white" href="/delete">Discharge</a>
              <a className="nav-link text-white" href="/view">View Patients</a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navigation