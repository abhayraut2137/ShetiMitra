import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/jobs",
                {
                    title: formData.title,
                    description: formData.description,
                    workType: formData.workType,
                    numberOfWorkers: Number(formData.numberOfWorkers),
                    paymentPerWorker: Number(formData.paymentPerWorker),
                    workDate: formData.workDate,
                    startTime: formData.startTime,
                    location: {
                        village: formData.village,
                        taluka: formData.taluka,
                        district: formData.district
                    }
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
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
                                min="1"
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