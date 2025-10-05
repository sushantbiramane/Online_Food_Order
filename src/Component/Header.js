

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Header.css'

function Header() {
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const data = sessionStorage.getItem("userInfo");
    if (data) setUserData(JSON.parse(data));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("userInfo");
    sessionStorage.removeItem("loginStatus");
    setUserData({});
    navigate("/");
  };

  const conditionalHeader = () => {
    if (userData.name) {
      return (
        <>
          <Link className="btn btn-success me-2">
            <span className="glyphicon glyphicon-user"></span> Hi {userData.name}
          </Link>
          <button className="btn btn-danger" onClick={handleLogout}>
            <span className="glyphicon glyphicon-log-out"></span> Logout
          </button>
        </>
      );
    } else {
      return (
        <>
          <Link to="/login" className="btn btn-success me-2">
            <span className="glyphicon glyphicon-log-in"></span> Login
          </Link>
          <Link to="/register" className="btn btn-danger">
            <span className="glyphicon glyphicon-user"></span> Sign Up
          </Link>
        </>
      );
    }
  };

  return (
    <header className="d-flex justify-content-between align-items-center p-3 bg-dark text-white">
      <div id="brand">
        <span className="h4">BIRAMANE WEB</span> &nbsp;
        <Link to="/" className="btn btn-info btn-sm">Home</Link>
      </div>
      <div id="social">{conditionalHeader()}</div>
    </header>
  );
}

export default Header;

