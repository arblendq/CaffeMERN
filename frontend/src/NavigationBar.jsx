import React, { useContext, useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "./Auth/UserContext";
import axios from "axios";

const NavigationBar = () => {
  const nav = useNavigate();
  const { userInfo, setUserInfo } = useContext(UserContext);

  /* =========================
     DARK MODE 
  ========================= */
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  /* =========================
     FETCH USER (ONCE)
  ========================= */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/user/", {
          withCredentials: true,
        });
        setUserInfo(res.data);
      } catch {
        console.log("No active session");
      }
    };

    if (!userInfo?.email) {
      fetchUser();
    }
}, [setUserInfo, userInfo?.email]);
 // run once only

  /* =========================
     LOGOUT
  ========================= */
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/logout/",
        {},
        { withCredentials: true }
      );
      setUserInfo(null);
      nav("/login", { replace: true });
    } catch {
      console.log("Logout failed");
    }
  };

  return (
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          COFFEE HEAVEN
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto align-items-lg-center">

            <Nav.Link as={NavLink} to="/menu">
              Menu
            </Nav.Link>

            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>

            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>

            

            {/* ADMIN LINKS */}
            {userInfo?.role === "admin" && (
              <>
                <Nav.Link as={NavLink} to="/read">
                  Read All
                </Nav.Link>
                <Nav.Link as={NavLink} to="/createItem">
                  Create
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="align-items-lg-center">
            {userInfo?.email ? (
              <>
                <Nav.Link as={NavLink} to="/user">
                  {userInfo.username}
                </Nav.Link>

                <Nav.Link onClick={handleLogout}>
                  Logout
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/register">
                  Register
                </Nav.Link>

                <Nav.Link as={NavLink} to="/login">
                  Login
                </Nav.Link>
              </>
            )}

            {/* DARK MODE BUTTON */}
            <button
              onClick={toggleTheme}
              className="btn btn-sm btn-warning ms-lg-3 mt-2 mt-lg-0"
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
