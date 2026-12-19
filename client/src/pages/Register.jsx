import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { api } from "../api/axiosInstance";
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
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: name === "phone"
                ? value.replace(/\D/g, "").slice(0, 10)
                : value
        });
    };

    const validateForm = () => {
        if (!formData.name.trim()) {
            return "Please enter your full name";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            return "Please enter a valid email address";
        }

        if (!/^\d{10}$/.test(formData.phone)) {
            return "Phone number must contain exactly 10 digits";
        }

        if (formData.password.length < 6) {
            return "Password must be at least 6 characters";
        }

        if (!["farmer", "labourer"].includes(formData.role)) {
            return "Please select a valid role";
        }

        if (!formData.village.trim()) {
            return "Please enter your village";
        }

        if (!formData.taluka.trim()) {
            return "Please enter your taluka";
        }

        if (!formData.district.trim()) {
            return "Please enter your district";
        }

        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/auth/register", {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
                phone: formData.phone,
                role: formData.role,
                location: {
                    village: formData.village.trim(),
                    taluka: formData.taluka.trim(),
                    district: formData.district.trim()
                }
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            if (response.data.user.role === "labourer") {
                navigate("/labourer/dashboard");
            } else {
                navigate("/dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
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
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={10}
                        inputMode="numeric"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Minimum 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={6}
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