import React, { useState, useEffect } from "react";
import axios from "axios";
import { data, Link, useNavigate } from "react-router-dom";
import { notifySuccess } from "../../components/ui/Elements/customToast";
import "./index.css";
import logo from "../../assets/logo.png";

const Loginform = () => {
  const [email, setEmail] = useState({
    value: "",
    emailError: "",
    emailErrorState: false,
  });
  const [password, setPassword] = useState({
    value: "",
    passError: "",
    passErrorState: false,
  });

  const [isFieldsNotEmpty, setFields] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  useEffect(() => {
    setFields(email.value !== "" && password.value !== "");
  }, [email, password]);

  const showPassword = () => {
    setShowPass(!showPass);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isFieldsNotEmpty === false) {
      return;
    }

    try {
      setLoading(true);
      const emailValue = email.value;
      const passValue = password.value;

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: emailValue,
          password: passValue,
        }
      );

      if (response.status === 200 && response.statusText === "OK") {
        const { token, user, success } = response.data;

        if (!token?.token || !success) {
          setErrorMessage(response.data.message);
          setLoading(false);
          return;
        }

        localStorage.setItem("token", token.token);
        localStorage.setItem("user", JSON.stringify(user));
        notifySuccess("Login success");
        navigate("/dashboard");
      } else {
        return setErrorMessage(response.data.message);
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        setErrorMessage(error.response.data || "Login failed");
      } else if (error.request) {
        setErrorMessage("No response from server. Please try again.");
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailBlur = () => {
    if (email.value.trim() === "") {
      setEmail({
        ...email,
        emailError: "*Required",
        emailErrorState: true,
      });
    } else {
      setEmail({
        ...email,
        emailError: "",
        emailErrorState: false,
      });
    }
  };

  const handlePassBlur = () => {
    if (password.value.trim() === "") {
      setPassword({
        ...password,
        passErrorState: true,
        passError: "*Required",
      });
    } else {
      setPassword({
        ...password,
        passErrorState: false,
        passError: "",
      });
    }
  };

  return (
    <div className="signup">
      <div className="d-flex flex-column align-items-center">
        <div className="small-logo-container">
          <img src={logo} alt="Logo" />
        </div>
        <h1 className="main-heading">Login</h1>
      </div>

      <form onSubmit={handleLogin} className="signup-form">
        <div className="mb-3">
          <label>Email:</label>
          <div className="d-flex align-items-center">
            <input
              type="email"
              name="email"
              value={email.value}
              onBlur={handleEmailBlur}
              onChange={(e) => setEmail({ ...email, value: e.target.value })}
              className="form-control email-input"
              placeholder="Enter your email"
            />
          </div>
          {email.emailErrorState && (
            <label className="message">{email.emailError}</label>
          )}
        </div>

        <div className="mb-3">
          <label>Password:</label>
          <div className="d-flex align-items-center">
            <input
              type={showPass ? "text" : "password"}
              name="password"
              className="form-control password-input"
              placeholder="Enter your password"
              value={password.value}
              onBlur={handlePassBlur}
              onChange={(e) =>
                setPassword({ ...password, value: e.target.value })
              }
            />
          </div>
          {password.passErrorState && (
            <label className="message">{password.passError}</label>
          )}
        </div>

        <div className="mb-3 show-pass-container">
          <div className="check-box-container">
            <input
              type="checkbox"
              onClick={showPassword}
              className="check-box"
              id="check"
            />

            <label htmlFor="check">Show password</label>
          </div>

          <div className="text-center">
            <a href="#">Forgot password?</a>
          </div>
        </div>
        {errorMsg !== "" && <p className="message">{errorMsg}</p>}
        {
          <button
            type="submit"
            className={`btn btn-primary sub-button
            `}
            disabled={!isFieldsNotEmpty}
          >
            {loading ? <span className="loader"></span> : "Login"}
          </button>
        }
        <div className="text-center mt-3">
          New to Register?<Link to="/signup">sign up</Link>
        </div>
      </form>
    </div>
  );
};
export default Loginform;
