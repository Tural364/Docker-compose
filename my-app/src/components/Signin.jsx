import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Signin() {
    const [user, setUser] = useState({
        username: "",
        email: "",
        password: ""
    });

    const login = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5021/api/auth/signin",
                user
            );

            alert(response.data.message);

        } catch {

            alert("Invalid email or password");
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
                    Sign In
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

                <button
                    className="auth-button"
                    onClick={login}
                >
                    Login
                </button>

                <Link
                    className="auth-link"
                    to="/"
                >
                    Create account
                </Link>

            </div>

        </div>
    );
}

export default Signin;