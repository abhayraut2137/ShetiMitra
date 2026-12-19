import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./EditJob.css";

function EditJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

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
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/jobs/${id}`
                );

                const job = response.data;

                setFormData({
                    title: job.title,
                    description: job.description,
                    workType: job.workType,
                    numberOfWorkers: job.numberOfWorkers,
                    paymentPerWorker: job.paymentPerWorker,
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await axios.put(
                `http://localhost:5000/api/jobs/${id}`,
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

            alert("Job updated successfully!");
            navigate(`/farmer/jobs/${id}`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update job."
            );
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
                        min={1}
                        value={formData.numberOfWorkers}
                        onChange={handleChange}
                        required
                    />

                    <label>Payment Per Worker (₹)</label>
                    <input
                        type="number"
                        name="paymentPerWorker"
                        min={1}
                        value={formData.paymentPerWorker}
                        onChange={handleChange}
                        required
                    />

                    <label>Work Date</label>
                    <input
                        type="date"
                        name="workDate"
                        value={formData.workDate}
                        onChange={handleChange}
                        required
                    />

                    <label>Start Time</label>
                    <input
                        type="text"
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
                        <button type="submit">
                            Save Changes
                        </button>

                        <button
                            type="button"
                            className="cancel-edit-button"
                            onClick={() => navigate(`/farmer/jobs/${id}`)}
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