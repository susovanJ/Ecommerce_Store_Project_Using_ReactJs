import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // SIGN UP
    if (currentState === "Sign Up") {
      console.log("Account Created:", formData);

      setMessage("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        setCurrentState("Login");
        setMessage("");
      }, 2000);
    }

    // LOGIN
    else if (currentState === "Login") {
      console.log("Login Data:", formData);

      setMessage("Login successful!");
    }

    // FORGOT PASSWORD
    else {
      console.log("Reset Password Email:", formData.email);

      setMessage("Password reset link sent to your email!");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        setCurrentState("Login");
        setMessage("");
      }, 2500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-100 via-white to-gray-200 px-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:max-w-md bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl px-8 py-10 border border-gray-200"
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800">
            {currentState}
          </h2>

          <div className="w-16 h-1 bg-black mx-auto mt-3 rounded-full"></div>

          <p className="text-gray-500 mt-3 text-sm">
            {currentState === "Login" &&
              "Welcome back! Please login."}

            {currentState === "Sign Up" &&
              "Create your new account."}

            {currentState === "Forgot Password" &&
              "Enter your email to reset password."}
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-5 bg-green-100 text-green-700 px-4 py-3 rounded-xl text-sm text-center">
            {message}
          </div>
        )}

        {/* Name */}
        {currentState === "Sign Up" && (
          <div className="mb-5">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={onChangeHandler}
              placeholder="Full Name"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:border-black transition-all duration-300"
            />
          </div>
        )}

        {/* Email */}
        <div className="mb-5">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChangeHandler}
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:border-black transition-all duration-300"
          />
        </div>

        {/* Password */}
        {currentState !== "Forgot Password" && (
          <div className="mb-3">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={onChangeHandler}
              placeholder="Password"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:border-black transition-all duration-300"
            />
          </div>
        )}

        {/* Options */}
        <div className="flex justify-between items-center text-sm mb-6">
          {currentState === "Login" ? (
            <p
              onClick={() => {
                setCurrentState("Forgot Password");
                setMessage("");
              }}
              className="text-gray-500 cursor-pointer hover:text-black transition"
            >
              Forgot Password?
            </p>
          ) : (
            <p
              onClick={() => {
                setCurrentState("Login");
                setMessage("");
              }}
              className="text-gray-500 cursor-pointer hover:text-black transition"
            >
              Back to Login
            </p>
          )}

          {currentState === "Login" && (
            <p
              onClick={() => {
                setCurrentState("Sign Up");
                setMessage("");
              }}
              className="cursor-pointer text-black font-medium hover:underline"
            >
              Create Account
            </p>
          )}

          {currentState === "Sign Up" && (
            <p
              onClick={() => {
                setCurrentState("Login");
                setMessage("");
              }}
              className="cursor-pointer text-black font-medium hover:underline"
            >
              Login Here
            </p>
          )}
        </div>

        {/* Button */}
        <button className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:scale-[1.02]">
          {currentState === "Login" && "Sign In"}

          {currentState === "Sign Up" && "Create Account"}

          {currentState === "Forgot Password" &&
            "Send Reset Link"}
        </button>
      </form>
    </div>
  );
};

export default Login;