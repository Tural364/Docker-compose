import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Signup() {

    const [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const signup = async () => {

        if (user.password !== user.confirmPassword) {

            alert("Passwords do not match");

            return;
        }

        try {

            await axios.post(
                "http://localhost:5021/api/auth/signup",
                {
                    username: user.username,
                    email: user.email,
                    password: user.password
                }
            );

            alert("User registered");

        } catch {

            alert("Error");
        }
    };

    return (

        <div className="auth-container">

            <div className="bg-animation">

                <div className="circle circle1"></div>

                <div className="circle circle2"></div>

                <div className="circle circle3"></div>

            </div>

            <div className="auth-card">

                <h1 className="auth-title">
                    Sign Up
                </h1>

                <input
                    className="auth-input"
                    type="text"
                    placeholder="Username"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            username: e.target.value
                        })
                    }
                />

                <input
                    className="auth-input"
                    type="email"
                    placeholder="Email"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            email: e.target.value
                        })
                    }
                />

                <input
                    className="auth-input"
                    type="password"
                    placeholder="Password"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            password: e.target.value
                        })
                    }
                />

                <input
                    className="auth-input"
                    type="password"
                    placeholder="Confirm Password"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            confirmPassword: e.target.value
                        })
                    }
                />

                <button
                    className="auth-button"
                    onClick={signup}
                >
                    Register
                </button>

                <Link
                    className="auth-link"
                    to="/signin"
                >
                    Already have an account?
                </Link>

            </div>

        </div>
    );
}

export default Signup;