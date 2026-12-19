import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        role: searchParams.get("role") || "",
        village: "",
        taluka: "",
        district: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                    role: formData.role,
                    location: {
                        village: formData.village,
                        taluka: formData.taluka,
                        district: formData.district
                    }
                }
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            if (response.data.user.role === "labourer") {
                navigate("/labourer/dashboard");
            } else {
                navigate("/dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                <Link to="/" className="register-brand">
                    🌱 ShetiMitra
                </Link>

                <h1>Create Your Account</h1>
                <p className="register-subtitle">
                    Join ShetiMitra and connect with your agricultural community.
                </p>

                {error && <div className="register-error">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Minimum 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        minLength="6"
                        required
                    />

                    <label>I want to register as</label>
                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select your role</option>
                        <option value="farmer">Farmer</option>
                        <option value="labourer">Labourer</option>
                    </select>

                    <h3 className="location-heading">Your Location</h3>

                    <label>Village</label>
                    <input
                        type="text"
                        name="village"
                        placeholder="Enter village"
                        value={formData.village}
                        onChange={handleChange}
                        required
                    />

                    <label>Taluka</label>
                    <input
                        type="text"
                        name="taluka"
                        placeholder="Enter taluka"
                        value={formData.taluka}
                        onChange={handleChange}
                        required
                    />

                    <label>District</label>
                    <input
                        type="text"
                        name="district"
                        placeholder="Enter district"
                        value={formData.district}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="register-login">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;