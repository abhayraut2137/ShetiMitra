import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axiosInstance";
import { useToast } from "../context/ToastContext";
import "./LabourerDashboard.css";

function LabourerDashboard() {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [availability, setAvailability] = useState(user.availability !== false);

    const [activeTab, setActiveTab] = useState("jobs");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [filters, setFilters] = useState({
        village: "",
        taluka: "",
        district: "",
        minPayment: ""
    });

    const fetchJobs = async () => {
        try {
            const response = await api.get("/jobs");

            setJobs(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.jobs || []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load available jobs."
            );
        }
    };

    const fetchApplications = async () => {
        try {
            const response = await api.get("/applications/my");

            setApplications(response.data.applications || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load your applications."
            );
        }
    };

    const loadDashboard = async () => {
        setLoading(true);
        setError("");

        await Promise.all([
            fetchJobs(),
            fetchApplications()
        ]);

        setLoading(false);
    };

    useEffect(() => {
        if (!localStorage.getItem("token") || user.role !== "labourer") {
            navigate("/login");
            return;
        }

        loadDashboard();
    }, []);

    const applyForJob = async (jobId) => {
        try {
            await api.post(`/applications/jobs/${jobId}`, {});

            showToast("Application submitted successfully!", "success");
            await loadDashboard();

        } catch (err) {
            showToast(
                err.response?.data?.message ||
                err.message ||
                "Unable to apply for this job.",
                "error"
            );
        }
    };

    const withdrawApplication = async (applicationId) => {
        if (!window.confirm("Are you sure you want to withdraw this application?")) {
            return;
        }

        try {
            await api.put(`/applications/${applicationId}/withdraw`, {});

            showToast("Application withdrawn successfully!", "success");
            await loadDashboard();

        } catch (err) {
            showToast(
                err.response?.data?.message ||
                err.message ||
                "Unable to withdraw application.",
                "error"
            );
        }
    };

    const updateAvailability = async () => {
        try {
            const newAvailability = !availability;

            await api.put("/users/availability", {
                availability: newAvailability
            });

            setAvailability(newAvailability);

            showToast(
                newAvailability
                    ? "You are now available for work."
                    : "You are now marked as unavailable.",
                "success"
            );

        } catch (err) {
            showToast(
                err.response?.data?.message ||
                err.message ||
                "Unable to update availability.",
                "error"
            );
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const appliedJobIds = applications.map(
        application => application.job?._id
    );

    const filteredJobs = jobs.filter(job => {
        const location = job.location || {};

        return (
            (!filters.village ||
                location.village?.toLowerCase().includes(filters.village.toLowerCase())) &&

            (!filters.taluka ||
                location.taluka?.toLowerCase().includes(filters.taluka.toLowerCase())) &&

            (!filters.district ||
                location.district?.toLowerCase().includes(filters.district.toLowerCase())) &&

            (!filters.minPayment ||
                job.paymentPerWorker >= Number(filters.minPayment))
        );
    });

    if (loading) {
        return <div className="labourer-loading">Loading dashboard...</div>;
    }

    return (
        <div className="labourer-dashboard">

            <header className="labourer-header">
                <div>
                    <h1>ShetiMitra</h1>
                    <p>Labourer Dashboard</p>
                </div>

                <div className="labourer-header-actions">
                    <span>Welcome, {user.name || "Labourer"}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="labourer-main">

                <section className="labourer-welcome">
                    <div>
                        <h2>Find Agricultural Work</h2>
                        <p>Discover nearby farming opportunities and apply for jobs.</p>
                    </div>

                    <div className="availability-control">
                        <span>Your Availability</span>

                        <button
                            className={availability ? "available" : "unavailable"}
                            onClick={updateAvailability}
                        >
                            {availability ? "Available" : "Not Available"}
                        </button>
                    </div>
                </section>

                <section className="labourer-stats">

                    <div className="labourer-stat-card">
                        <h3>{jobs.length}</h3>
                        <p>Available Jobs</p>
                    </div>

                    <div className="labourer-stat-card">
                        <h3>{applications.length}</h3>
                        <p>My Applications</p>
                    </div>

                    <div className="labourer-stat-card">
                        <h3>
                            {applications.filter(app => app.status === "accepted").length}
                        </h3>
                        <p>Accepted Applications</p>
                    </div>

                </section>

                <section className="labourer-content">

                    <div className="labourer-tabs">
                        <button
                            className={activeTab === "jobs" ? "active" : ""}
                            onClick={() => setActiveTab("jobs")}
                        >
                            Browse Jobs
                        </button>

                        <button
                            className={activeTab === "applications" ? "active" : ""}
                            onClick={() => setActiveTab("applications")}
                        >
                            My Applications
                        </button>
                    </div>

                    {error && (
                        <p className="labourer-error">{error}</p>
                    )}

                    {activeTab === "jobs" && (
                        <>
                            <div className="job-filters">
                                <h3>Find Jobs Near You</h3>

                                <div className="filter-fields">
                                    <input
                                        type="text"
                                        placeholder="Village"
                                        value={filters.village}
                                        onChange={e => setFilters({
                                            ...filters,
                                            village: e.target.value
                                        })}
                                    />

                                    <input
                                        type="text"
                                        placeholder="Taluka"
                                        value={filters.taluka}
                                        onChange={e => setFilters({
                                            ...filters,
                                            taluka: e.target.value
                                        })}
                                    />

                                    <input
                                        type="text"
                                        placeholder="District"
                                        value={filters.district}
                                        onChange={e => setFilters({
                                            ...filters,
                                            district: e.target.value
                                        })}
                                    />

                                    <input
                                        type="number"
                                        placeholder="Minimum Payment"
                                        value={filters.minPayment}
                                        onChange={e => setFilters({
                                            ...filters,
                                            minPayment: e.target.value
                                        })}
                                    />
                                </div>
                            </div>

                            <div className="labourer-jobs-heading">
                                <h2>Available Jobs</h2>
                                <span>{filteredJobs.length} Jobs Found</span>
                            </div>

                            <div className="labourer-job-list">

                                {filteredJobs.length === 0 ? (
                                    <div className="labourer-empty">
                                        <h3>No Jobs Found</h3>
                                        <p>Try changing your search filters.</p>
                                    </div>
                                ) : (
                                    filteredJobs.map(job => {
                                        const alreadyApplied = appliedJobIds.includes(job._id);
                                        const isFull = job.acceptedWorkers >= job.numberOfWorkers;

                                        return (
                                            <div className="labourer-job-card" key={job._id}>

                                                <div className="labourer-job-top">
                                                    <div>
                                                        <h3>{job.title}</h3>
                                                        <span>{job.workType}</span>
                                                    </div>

                                                    <strong>₹{job.paymentPerWorker}</strong>
                                                </div>

                                                <p className="labourer-job-description">
                                                    {job.description}
                                                </p>

                                                <div className="labourer-job-details">
                                                    <p>
                                                        📍 {job.location?.village}, {job.location?.taluka}, {job.location?.district}
                                                    </p>

                                                    <p>
                                                        📅 {new Date(job.workDate).toLocaleDateString("en-IN")}
                                                    </p>

                                                    <p>🕒 {job.startTime}</p>

                                                    <p>
                                                        👥 {Math.max(0, job.numberOfWorkers - job.acceptedWorkers)} Workers Needed
                                                    </p>

                                                    <p>
                                                        Farmer: {job.farmer?.name || "Farmer"}
                                                    </p>
                                                </div>

                                                <button
                                                    className="apply-job-button"
                                                    disabled={!availability || alreadyApplied || isFull}
                                                    onClick={() => applyForJob(job._id)}
                                                >
                                                    {!availability
                                                        ? "Mark Available to Apply"
                                                        : alreadyApplied
                                                            ? "Already Applied"
                                                            : isFull
                                                                ? "Positions Filled"
                                                                : "Apply for Job"}
                                                </button>

                                            </div>
                                        );
                                    })
                                )}

                            </div>
                        </>
                    )}

                    {activeTab === "applications" && (
                        <div className="my-applications">

                            <h2>My Applications</h2>

                            {applications.length === 0 ? (
                                <div className="labourer-empty">
                                    <h3>No Applications Yet</h3>
                                    <p>Apply for an available job to see it here.</p>
                                </div>
                            ) : (
                                applications.map(application => (
                                    <div className="my-application-card" key={application._id}>

                                        <div>
                                            <h3>{application.job?.title || "Job"}</h3>

                                            <p>
                                                Payment: ₹{application.job?.paymentPerWorker ?? "N/A"}
                                            </p>

                                            <p>
                                                Location: {application.job?.location?.village || "N/A"},
                                                {" "}
                                                {application.job?.location?.district || "N/A"}
                                            </p>

                                            <span className={`labourer-application-status ${application.status}`}>
                                                {application.status}
                                            </span>
                                        </div>

                                        {application.status === "pending" && (
                                            <button
                                                className="withdraw-button"
                                                onClick={() => withdrawApplication(application._id)}
                                            >
                                                Withdraw
                                            </button>
                                        )}

                                    </div>
                                ))
                            )}

                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default LabourerDashboard;