import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/axiosInstance";
import { useToast } from "../context/ToastContext";
import "./EditJob.css";

function EditJob() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();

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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const today = new Date();

    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await api.get(`/jobs/${id}`);

                const job = response.data;

                setFormData({
                    title: job.title,
                    description: job.description,
                    workType: job.workType,
                    numberOfWorkers: String(job.numberOfWorkers),
                    paymentPerWorker: String(job.paymentPerWorker),
                    workDate: new Date(job.workDate)
                        .toLocaleDateString("en-CA", {
                            timeZone: "Asia/Kolkata"
                        }),
                    startTime: job.startTime,
                    village: job.location.village,
                    taluka: job.location.taluka,
                    district: job.location.district
                });

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load job details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Validate updated job details
    const validateForm = () => {
        if (!formData.title.trim()) {
            return "Please enter a job title";
        }

        if (!formData.description.trim()) {
            return "Please enter a job description";
        }

        if (!formData.workType.trim()) {
            return "Please enter a work type";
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

        setSaving(true);

        try {
            await api.put(`/jobs/${id}`, {
                title: formData.title.trim(),
                description: formData.description.trim(),
                workType: formData.workType.trim(),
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

            showToast("Job updated successfully!", "success");
            navigate(`/farmer/jobs/${id}`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to update job."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="edit-job-container">Loading job details...</div>;
    }

    return (
        <div className="edit-job-container">
            <div className="edit-job-card">
                <h1>Edit Job</h1>
                <p>Update the details of your agricultural job.</p>

                {error && <div className="edit-job-error">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <label>Job Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <label>Work Type</label>
                    <input
                        type="text"
                        name="workType"
                        value={formData.workType}
                        onChange={handleChange}
                        required
                    />

                    <label>Number of Workers</label>
                    <input
                        type="number"
                        name="numberOfWorkers"
                        min="1"
                        step="1"
                        value={formData.numberOfWorkers}
                        onChange={handleChange}
                        required
                    />

                    <label>Payment Per Worker (₹)</label>
                    <input
                        type="number"
                        name="paymentPerWorker"
                        min="0.01"
                        step="any"
                        value={formData.paymentPerWorker}
                        onChange={handleChange}
                        required
                    />

                    <label>Work Date</label>
                    <input
                        type="date"
                        name="workDate"
                        min={minDate}
                        value={formData.workDate}
                        onChange={handleChange}
                        required
                    />

                    <label>Start Time</label>
                    <input
                        type="time"
                        name="startTime"
                        value={formData.startTime}
                        onChange={handleChange}
                        required
                    />

                    <h3>Job Location</h3>

                    <label>Village</label>
                    <input
                        type="text"
                        name="village"
                        value={formData.village}
                        onChange={handleChange}
                        required
                    />

                    <label>Taluka</label>
                    <input
                        type="text"
                        name="taluka"
                        value={formData.taluka}
                        onChange={handleChange}
                        required
                    />

                    <label>District</label>
                    <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleChange}
                        required
                    />

                    <div className="edit-job-buttons">
                        <button type="submit" disabled={saving}>
                            {saving ? "Saving Changes..." : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            className="cancel-edit-button"
                            onClick={() => navigate(`/farmer/jobs/${id}`)}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditJob;