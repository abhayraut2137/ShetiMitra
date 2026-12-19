import FarmerDashboard from "./pages/FarmerDashboard";
import CreateJob from "./pages/CreateJob";
import JobDetails from "./pages/JobDetails";
import LabourerDashboard from "./pages/LabourerDashboard";
import Login from "./pages/Login";
import EditJob from "./pages/EditJob";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register";
import "./App.css";
import { ToastProvider } from "./context/ToastContext";

function Home() {
    const [language, setLanguage] = useState("en");
    const navigate = useNavigate();

    const content = {
        en: {
            home: "Home",
            about: "About",
            how: "How It Works",
            login: "Login",
            register: "Get Started",
            badge: "Connecting Farmers & Workers",
            heading: "Find the Right Workers for Your Farm",
            description: "ShetiMitra connects farmers with local agricultural workers. Post jobs, find available workers and make farming easier.",
            farmer: "I'm a Farmer",
            labourer: "I'm a Labourer",
            featuresHeading: "Everything You Need for Farm Labour",
            feature1: "Post Jobs Easily",
            feature1Desc: "Farmers can post their labour requirements with date, location and payment.",
            feature2: "Find Local Work",
            feature2Desc: "Workers can discover agricultural jobs available in their nearby areas.",
            feature3: "Simple Hiring",
            feature3Desc: "Manage applications and select workers according to your requirements.",
            howHeading: "How ShetiMitra Works",
            step1: "Create an Account",
            step1Desc: "Register as a farmer or labourer.",
            step2: "Connect",
            step2Desc: "Farmers post jobs and labourers apply.",
            step3: "Get to Work",
            step3Desc: "Farmers select workers and get their work done.",
            footer: "Connecting Farmers & Workers"
        },
        mr: {
            home: "मुख्यपृष्ठ",
            about: "आमच्याबद्दल",
            how: "कसे कार्य करते",
            login: "लॉगिन",
            register: "सुरू करा",
            badge: "शेतकरी आणि कामगारांना जोडणारे व्यासपीठ",
            heading: "तुमच्या शेतीसाठी योग्य कामगार शोधा",
            description: "शेतीमित्र शेतकऱ्यांना स्थानिक शेतमजुरांशी जोडते. कामाची जाहिरात करा आणि उपलब्ध कामगार शोधा.",
            farmer: "मी शेतकरी आहे",
            labourer: "मी शेतमजूर आहे",
            featuresHeading: "शेतमजुरांसाठी आवश्यक सुविधा",
            feature1: "सहज काम पोस्ट करा",
            feature1Desc: "शेतकरी तारीख, ठिकाण आणि मजुरीसह काम पोस्ट करू शकतात.",
            feature2: "स्थानिक काम शोधा",
            feature2Desc: "कामगार त्यांच्या जवळील शेतीची कामे शोधू शकतात.",
            feature3: "सोपे काम व्यवस्थापन",
            feature3Desc: "अर्ज व्यवस्थापित करा आणि योग्य कामगार निवडा.",
            howHeading: "शेतीमित्र कसे कार्य करते",
            step1: "खाते तयार करा",
            step1Desc: "शेतकरी किंवा कामगार म्हणून नोंदणी करा.",
            step2: "जोडले जा",
            step2Desc: "शेतकरी काम पोस्ट करतात आणि कामगार अर्ज करतात.",
            step3: "काम सुरू करा",
            step3Desc: "शेतकरी कामगार निवडतात आणि काम पूर्ण करतात.",
            footer: "शेतकरी आणि कामगारांना जोडणारे व्यासपीठ"
        }
    };

    const t = content[language];

    return (
        <div className="app">
            <nav className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-icon">🌱</span>
                    <span>Sheti<span className="brand-highlight">Mitra</span></span>
                </Link>

                <div className="nav-links">
                    <a href="#home">{t.home}</a>
                    <a href="#features">{t.about}</a>
                    <a href="#how-it-works">{t.how}</a>
                </div>

                <div className="nav-actions">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="language-select"
                    >
                        <option value="en">English</option>
                        <option value="mr">मराठी</option>
                    </select>

                    <button className="login-btn" onClick={() => navigate("/login")}>
                        {t.login}
                    </button>

                    <button className="nav-register" onClick={() => navigate("/register")}>
                        {t.register}
                    </button>
                </div>
            </nav>

            <section className="hero-section" id="home">
                <div className="hero-content">
                    <span className="hero-badge">🌾 {t.badge}</span>
                    <h1>{t.heading}</h1>
                    <p>{t.description}</p>

                    <div className="hero-buttons">
                        <button className="primary-btn" onClick={() => navigate("/register?role=farmer")}>
                            {t.farmer} →
                        </button>

                        <button className="secondary-btn" onClick={() => navigate("/register?role=labourer")}>
                            {t.labourer} →
                        </button>
                    </div>

                    <div className="hero-stats">
                        <div><h3>01</h3><span>Easy Registration</span></div>
                        <div><h3>02</h3><span>Local Connections</span></div>
                        <div><h3>03</h3><span>Simple Hiring</span></div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="visual-card">
                        <div className="visual-icon">🌾</div>
                        <h2>ShetiMitra</h2>
                        <p>Growing Together, Working Together</p>
                        <div className="visual-info">
                            <span>👨‍🌾 Farmers</span>
                            <span>🤝 Workers</span>
                            <span>🌱 Agriculture</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features-section" id="features">
                <div className="section-heading">
                    <span>OUR FEATURES</span>
                    <h2>{t.featuresHeading}</h2>
                </div>

                <div className="feature-grid">
                    <div className="feature-card">
                        <div className="feature-icon">📝</div>
                        <h3>{t.feature1}</h3>
                        <p>{t.feature1Desc}</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📍</div>
                        <h3>{t.feature2}</h3>
                        <p>{t.feature2Desc}</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🤝</div>
                        <h3>{t.feature3}</h3>
                        <p>{t.feature3Desc}</p>
                    </div>
                </div>
            </section>

            <section className="how-section" id="how-it-works">
                <div className="section-heading">
                    <span>GET STARTED</span>
                    <h2>{t.howHeading}</h2>
                </div>

                <div className="steps-grid">
                    <div className="step-card">
                        <span className="step-number">01</span>
                        <h3>{t.step1}</h3>
                        <p>{t.step1Desc}</p>
                    </div>
                    <div className="step-card">
                        <span className="step-number">02</span>
                        <h3>{t.step2}</h3>
                        <p>{t.step2Desc}</p>
                    </div>
                    <div className="step-card">
                        <span className="step-number">03</span>
                        <h3>{t.step3}</h3>
                        <p>{t.step3Desc}</p>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <Link to="/" className="brand">🌱 ShetiMitra</Link>
                <p>{t.footer} © 2026 ShetiMitra</p>
            </footer>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <ToastProvider>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<FarmerDashboard />} />
                    <Route path="/farmer/create-job" element={<CreateJob />} />
                    <Route path="/farmer/jobs/:id" element={<JobDetails />} />
                    <Route path="/farmer/jobs/:id/edit" element={<EditJob />} />
                    <Route path="/labourer/dashboard" element={<LabourerDashboard />} />
                </Routes>
            </ToastProvider>
        </BrowserRouter>
    );
}

export default App;