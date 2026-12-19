import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./JobDetails.css";

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const fetchDetails = async () => {
        try {
            const jobResponse = await axios.get(
                `http://localhost:5000/api/jobs/${id}`
            );

            setJob(jobResponse.data);

            const applicationResponse = await axios.get(
                `http://localhost:5000/api/applications/jobs/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = applicationResponse.data;
            setApplications(Array.isArray(data) ? data : data.applications || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load job details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [id]);
    const closeJob = async () => {
    const confirmed = window.confirm(
        "Are you sure you want to close this job? Labourers will no longer be able to apply."
    );

    if (!confirmed) return;

    try {
        await axios.put(
            `http://localhost:5000/api/jobs/${id}`,
            { status: "closed" },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert("Job closed successfully!");
        await fetchDetails();

    } catch (err) {
        alert(
            err.response?.data?.message ||
            "Unable to close job."
        );
    }
};

const deleteJob = async () => {
    const confirmed = window.confirm(
        "Are you sure you want to permanently delete this job?"
    );

    if (!confirmed) return;

    try {
        await axios.delete(
            `http://localhost:5000/api/jobs/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert("Job deleted successfully!");
        navigate("/dashboard");

    } catch (err) {
        alert(
            err.response?.data?.message ||
            "Unable to delete job."
        );
    }
};
    const updateStatus = async (applicationId, status) => {
        try {
            await axios.put(
                `http://localhost:5000/api/applications/${applicationId}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(`Application ${status} successfully!`);
            fetchDetails();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update application."
            );
        }
    };

    if (loading) {
        return <div className="job-details-message">Loading job details...</div>;
    }

    if (error || !job) {
        return (
            <div className="job-details-message">
                <p>{error || "Job not found."}</p>
                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="job-details-page">

            <header className="job-details-header">
                <Link to="/dashboard" className="back-link">
                    ← Back to Dashboard
                </Link>
                <h1>Manage Job</h1>
                <p>View job information and manage labourer applications.</p>
            </header>

            <section className="job-info-card">
                <div className="job-info-heading">
                <div>
                    <h2>{job.title}</h2>
                    <span className={`job-status ${job.status}`}>
                        {job.status}
                    </span>
                </div>

                <div className="job-management-actions">
                    <button
                        className="edit-job-button"
                        onClick={() => navigate(`/farmer/jobs/${id}/edit`)}
                    >
                        Edit Job
                    </button>
                    {job.status === "open" && (
                        <button
                            className="close-job-button"
                            onClick={closeJob}
                        >
                            Close Job
                        </button>
                    )}

                    <button
                        className="delete-job-button"
                        onClick={deleteJob}
                    >
                        Delete Job
                    </button>
                </div>
            </div>

                <p className="job-description">{job.description}</p>

                <div className="job-info-grid">
                    <div>
                        <span>Work Type</span>
                        <strong>{job.workType}</strong>
                    </div>

                    <div>
                        <span>Workers Required</span>
                        <strong>{job.numberOfWorkers}</strong>
                    </div>

                    <div>
                        <span>Workers Hired</span>
                        <strong>{job.acceptedWorkers}</strong>
                    </div>

                    <div>
                        <span>Payment Per Worker</span>
                        <strong>₹{job.paymentPerWorker}</strong>
                    </div>

                    <div>
                        <span>Work Date</span>
                        <strong>
                            {new Date(job.workDate).toLocaleDateString("en-IN")}
                        </strong>
                    </div>

                    <div>
                        <span>Start Time</span>
                        <strong>{job.startTime}</strong>
                    </div>

                    <div>
                        <span>Village</span>
                        <strong>{job.location?.village}</strong>
                    </div>

                    <div>
                        <span>Taluka</span>
                        <strong>{job.location?.taluka}</strong>
                    </div>

                    <div>
                        <span>District</span>
                        <strong>{job.location?.district}</strong>
                    </div>
                </div>
            </section>

            <section className="applications-section">
                <div className="applications-heading">
                    <h2>Labourer Applications</h2>
                    <span>{applications.length} Applications</span>
                </div>

                {applications.length === 0 ? (
                    <div className="no-applications">
                        <h3>No Applications Yet</h3>
                        <p>Applications from labourers will appear here.</p>
                    </div>
                ) : (
                    <div className="applications-list">
                        {applications.map((application) => (
                            <div className="application-card" key={application._id}>

                                <div className="applicant-info">
                                    <h3>
                                        {application.labourer?.name || "Labourer"}
                                    </h3>

                                    <p>
                                        Phone: {application.labourer?.phone || "Not available"}
                                    </p>

                                    <p>
                                        Location:{" "}
                                        {application.labourer?.location?.village || "N/A"},
                                        {" "}
                                        {application.labourer?.location?.taluka || "N/A"},
                                        {" "}
                                        {application.labourer?.location?.district || "N/A"}
                                    </p>

                                    <span className={`application-status ${application.status}`}>
                                        {application.status}
                                    </span>
                                </div>

                                {application.status === "pending" && (
                                    <div className="application-actions">
                                        <button
                                            className="accept-button"
                                            onClick={() =>
                                                updateStatus(application._id, "accepted")
                                            }
                                        >
                                            Accept
                                        </button>

                                        <button
                                            className="reject-button"
                                            onClick={() =>
                                                updateStatus(application._id, "rejected")
                                            }
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}

                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}

export default JobDetails;