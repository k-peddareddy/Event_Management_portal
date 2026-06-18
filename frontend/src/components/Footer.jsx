import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">

        <div className="row">

          <div className="col-md-6">
            <h5>Event Management Portal</h5>
            <p className="text-light">
              Organize, manage and participate in events effortlessly.
            </p>
          </div>

          <div className="col-md-6 text-md-end">
            <h6>Quick Links</h6>
            <p className="mb-1">Home</p>
            <p className="mb-1">Events</p>
            <p className="mb-1">Dashboard</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Event Management Portal. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;