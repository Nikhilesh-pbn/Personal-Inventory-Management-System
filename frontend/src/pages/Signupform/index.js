import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";
import logo from "../../assets/logo.png";

const Signupform = () => {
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
  const [isAgreed, setIsAgreed] = useState(false);
  const [errorMsg, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setFields(email.value !== "" && password.value !== "" && isAgreed);
  }, [email, password, isAgreed]);

  const showPassword = () => setShowPass(!showPass);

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

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFields(false);

    if (!isFieldsNotEmpty) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          email: email.value,
          password: password.value,
        }
      );

      const { token, user, success, message } = response.data;

      if (!success) {
        setErrorMessage(message || "Signup failed");
        setLoading(false);
        setFields(false);
        return;
      }

      if (token?.token) {
        localStorage.setItem("token", token.token);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    } catch (error) {
      if (error.response) {
        setErrorMessage(error.response.data.message || "Signup failed");
      } else if (error.request) {
        setErrorMessage("No response from server. Please try again.");
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
      setFields(true);
    }
  };

  return (
    <div className="signup">
      <div className="d-flex flex-column align-items-center">
        <div className="small-logo-container">
          <img src={logo} alt="Logo" />
        </div>
        <h1 className="main-heading">signup</h1>
      </div>

      <form onSubmit={handleSignup} className="signup-form">
        <div className="mb-3">
          <label>Email:</label>
          <input
            type="email"
            className="form-control email-input"
            placeholder="Enter your email"
            value={email.value}
            onBlur={handleEmailBlur}
            onChange={(e) => setEmail({ ...email, value: e.target.value })}
          />
          {email.emailErrorState && (
            <label className="message">{email.emailError}</label>
          )}
        </div>

        <div className="mb-3">
          <label>Password:</label>
          <input
            type={showPass ? "text" : "password"}
            className="form-control password-input"
            placeholder="Enter your password"
            value={password.value}
            onBlur={handlePassBlur}
            onChange={(e) =>
              setPassword({ ...password, value: e.target.value })
            }
          />
          {password.passErrorState && (
            <label className="message">{password.passError}</label>
          )}
        </div>

        <div className="mb-3 show-pass-container d-flex justify-content-between">
          <div className="check-box-container">
            <input
              type="checkbox"
              onClick={showPassword}
              className="check-box"
              id="check"
            />
            <label htmlFor="check">Show password</label>
          </div>
        </div>

        <div className="check-box-container mb-4">
          <input
            className="check-box"
            type="checkbox"
            onClick={() => setIsAgreed(!isAgreed)}
            id="agree"
          />
          <label htmlFor="agree">
            I agree to the{" "}
            <a href="terms.html" target="_blank">
              Terms & Conditions
            </a>
            .
          </label>
        </div>
        {errorMsg && <p className="message">{errorMsg}</p>}
        <button
          type="submit"
          className={`btn btn-primary sub-button`}
          disabled={!isFieldsNotEmpty}
        >
          {loading ? <span className="loader"></span> : "Signup"}
        </button>

        <div className="text-center mt-3">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </form>
    </div>
  );
};

export default Signupform;
