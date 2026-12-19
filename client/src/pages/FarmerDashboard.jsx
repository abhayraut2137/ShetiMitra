import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axiosInstance";
import "./FarmerDashboard.css";

function FarmerDashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");
    const token = localStorage.getItem("token");

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.get("/jobs/my");
                setJobs(Array.isArray(response.data) ? response.data : []);

                const allJobs = Array.isArray(response.data)
                    ? response.data
                    : response.data.jobs || [];

                const myJobs = allJobs.filter((job) => {
                    const farmerId = job.farmer?._id || job.farmer;
                    return farmerId === user?.id;
                });

                setJobs(myJobs);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load your jobs. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchJobs();
        } else {
            setLoading(false);
        }
    }, [user?.id]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    if (!user || !token) {
        return (
            <div className="dashboard-message">
                Please login to access your dashboard.
                <button onClick={() => navigate("/login")}>Login</button>
            </div>
        );
    }

    return (
        <div className="farmer-dashboard">

            <nav className="dashboard-navbar">
                <div className="dashboard-brand">
                    🌱 ShetiMitra
                </div>

                <div className="dashboard-nav-right">
                    <span>Welcome, {user.name}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </nav>

            <main className="dashboard-content">

                <div className="dashboard-heading">
                    <div>
                        <span className="dashboard-badge">FARMER DASHBOARD</span>
                        <h1>Welcome, {user.name}!</h1>
                        <p>Manage your farm labour requirements in one place.</p>
                    </div>

                    <button
                        className="create-job-btn"
                        onClick={() => navigate("/farmer/create-job")}
                    >
                        + Post a New Job
                    </button>
                </div>

                <div className="dashboard-stats">

                    <div className="stat-card">
                        <span>📋</span>
                        <div>
                            <h2>{jobs.length}</h2>
                            <p>Total Jobs Posted</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <span>🟢</span>
                        <div>
                            <h2>{jobs.filter(job => job.status === "open").length}</h2>
                            <p>Open Jobs</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <span>👨‍🌾</span>
                        <div>
                            <h2>
                                {jobs.reduce(
                                    (total, job) => total + (job.acceptedWorkers || 0),
                                    0
                                )}
                            </h2>
                            <p>Workers Hired</p>
                        </div>
                    </div>

                </div>

                <section className="my-jobs-section">

                    <div className="my-jobs-heading">
                        <h2>My Posted Jobs</h2>
                        <p>View and manage your agricultural job postings.</p>
                    </div>

                    {loading && <p className="dashboard-message">Loading your jobs...</p>}

                    {error && <p className="dashboard-error">{error}</p>}

                    {!loading && !error && jobs.length === 0 && (
                        <div className="empty-jobs">
                            <div>🌾</div>
                            <h3>No Jobs Posted Yet</h3>
                            <p>Start by posting your first agricultural job.</p>

                            <button
                                className="create-job-btn"
                                onClick={() => navigate("/farmer/create-job")}
                            >
                                Post Your First Job
                            </button>
                        </div>
                    )}

                    <div className="jobs-grid">
                        {jobs.map((job) => (
                            <div className="job-card" key={job._id}>

                                <div className="job-card-top">
                                    <h3>{job.title}</h3>
                                    <span className={`job-status ${job.status}`}>
                                        {job.status}
                                    </span>
                                </div>

                                <p className="job-location">
                                    📍 {job.location?.village}, {job.location?.taluka}, {job.location?.district}
                                </p>

                                <div className="job-details">
                                    <p>👷 Required: {job.numberOfWorkers}</p>
                                    <p>🤝 Accepted: {job.acceptedWorkers || 0}</p>
                                    <p>💰 ₹{job.paymentPerWorker} / worker</p>
                                    <p>📅 {new Date(job.workDate).toLocaleDateString("en-IN")}</p>
                                </div>

                                <button
                                    className="view-job-btn"
                                    onClick={() => navigate(`/farmer/jobs/${job._id}`)}
                                >
                                    Manage Job →
                                </button>

                            </div>
                        ))}
                    </div>

                </section>

            </main>

        </div>
    );
}

export default FarmerDashboard;