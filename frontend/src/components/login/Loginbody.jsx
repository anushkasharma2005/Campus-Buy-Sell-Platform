import logo from "../../assets/logo.png";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Import css modules stylesheet as styles
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./Loginbody.module.css";

const backendUrl = "http://localhost:5003";


function Login() {
  const navigate = useNavigate();
  const [jwtToken, setJwtToken] = useState(null); // State to track when the token is set

  const handleLogin = async (event) => {
    event.preventDefault();

    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; // Clear the cookie

    const email = event.target.email.value;
    const password = event.target.password.value; // get the email Id and password from form

    try {
      const response = await axios.post(`${backendUrl}/api/login`, {
        // connect to node server and request to create user if it does not exist
        email,
        password,
      });

      const message = response.data.message; // get the message from the response of the backend server

      if (
        message == "User registered successfully" ||
        message == "User password is correct"
      ) {
        const token = response.data.token;
        console.log(token.token);
        document.cookie = `token=${token.token}; path=/;`;
        setJwtToken(token.token); // Set the token in the state

        if (token && token.token) {
          axios.defaults.headers.common["Authorization"] = `Bearer ${token.token}`;
        } else {
          console.error("Token is invalid:", token);
        }

        navigate('/setprofile');
      } else {
        alert(message);
        window.location.reload();
      }
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
    }
  };

  return (
    <>
      <div className={`${styles.container}`}>
        <div className={`${styles.login_container}`}>
          <div className={`${styles.container_right}`}>
            {" "}
            <img src={logo} alt="Logo" className={`${styles.img}`} />
          </div>
          <div className={`${styles.container_left}`}>
            <h1 className={`${styles.heading}`}>Login</h1>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                name="email"
                placeholder="IIIT Email ID"
                className={` ${styles.input_custom} form-control`}
                required
              />{" "}
              <br />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className={` ${styles.input_custom} form-control`}
                required
              />{" "}
              <br />
              <button type="submit" className={` ${styles.custom_button}`}  >Login</button>
              <br />
              <div className={`${styles.hr_container}`}>
                <hr />
                <p>OR</p>
                <hr />
              </div>
              <button type="submit" className={` ${styles.custom_button}`}  >Login with CAS</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
