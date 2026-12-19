import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/axiosInstance";
import "./CreateJob.css";

function CreateJob() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        workType: "",
        numberOfWorkers: "",
        paymentPerWorker: "",
        workDate: "",
        startTime: "",
        village: "",
        taluka: "",
        district: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const today = new Date();
    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Validate job details before submitting
    const validateForm = () => {
        if (!formData.title.trim()) {
            return "Please enter a job title";
        }

        if (!formData.workType) {
            return "Please select a work type";
        }

        if (!formData.description.trim()) {
            return "Please enter a job description";
        }

        if (
            !/^\d+$/.test(formData.numberOfWorkers) ||
            Number(formData.numberOfWorkers) < 1
        ) {
            return "Number of workers must be a positive whole number";
        }

        if (
            !/^\d+(\.\d+)?$/.test(formData.paymentPerWorker) ||
            Number(formData.paymentPerWorker) <= 0
        ) {
            return "Payment per worker must be greater than zero";
        }

        if (!formData.workDate || formData.workDate < minDate) {
            return "Please select a valid future or current date";
        }

        if (!formData.startTime) {
            return "Please select a start time";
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
            await api.post("/jobs", {
                title: formData.title.trim(),
                description: formData.description.trim(),
                workType: formData.workType,
                numberOfWorkers: Number(formData.numberOfWorkers),
                paymentPerWorker: Number(formData.paymentPerWorker),
                workDate: formData.workDate,
                startTime: formData.startTime,
                location: {
                    village: formData.village.trim(),
                    taluka: formData.taluka.trim(),
                    district: formData.district.trim()
                }
            });

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to create job. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-job-page">
            <div className="create-job-container">

                <Link to="/dashboard" className="back-link">
                    ← Back to Dashboard
                </Link>

                <div className="create-job-header">
                    <span>FARMER PORTAL</span>
                    <h1>Post a New Job</h1>
                    <p>Tell local agricultural workers about your labour requirements.</p>
                </div>

                {error && (
                    <div className="create-job-error">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <h3>Job Information</h3>

                    <label>Job Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="e.g. Sugarcane Cutting"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Work Type</label>
                    <select
                        name="workType"
                        value={formData.workType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select work type</option>
                        <option value="Harvesting">Harvesting</option>
                        <option value="Sowing">Sowing</option>
                        <option value="Planting">Planting</option>
                        <option value="Weeding">Weeding</option>
                        <option value="Irrigation">Irrigation</option>
                        <option value="Cutting">Cutting</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Job Description</label>
                    <textarea
                        name="description"
                        placeholder="Describe the agricultural work..."
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        required
                    />

                    <div className="form-row">

                        <div>
                            <label>Number of Workers Required</label>
                            <input
                                type="number"
                                name="numberOfWorkers"
                                min="1"
                                step="1"
                                placeholder="e.g. 10"
                                value={formData.numberOfWorkers}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Payment Per Worker (₹)</label>
                            <input
                                type="number"
                                name="paymentPerWorker"
                                min="0.01"
                                step="any"
                                placeholder="e.g. 500"
                                value={formData.paymentPerWorker}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <h3>Work Schedule</h3>

                    <div className="form-row">

                        <div>
                            <label>Work Date</label>
                            <input
                                type="date"
                                name="workDate"
                                min={minDate}
                                value={formData.workDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Start Time</label>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <h3>Work Location</h3>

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
                        {loading ? "Posting Job..." : "Post Job"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default CreateJob;