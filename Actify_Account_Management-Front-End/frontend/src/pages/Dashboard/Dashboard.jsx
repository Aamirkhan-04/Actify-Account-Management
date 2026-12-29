
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    Building2,
    CheckCircle,
    XCircle,
    Layers,
    ArrowUpRight,
} from "lucide-react";

const API_URL = "https://actify-account-management.onrender.com/api/dashboard";

function Dashboard() {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(API_URL);
                setDashboardData(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard data."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const total = dashboardData?.totalAccounts ?? 0;
    const active = dashboardData?.activeAccounts ?? 0;
    const inactive = dashboardData?.inactiveAccounts ?? 0;

    const activePercentage = total > 0
        ? Math.round((active / total) * 100)
        : 0;

    const stats = [
        {
            title: "Total Accounts",
            value: total,
            description: "All records",
            icon: Building2,
            color: "#2563eb",
            background: "#eff6ff",
        },
        {
            title: "Active",
            value: active,
            description: `${activePercentage}% of total`,
            icon: CheckCircle,
            color: "#16a34a",
            background: "#f0fdf4",
        },
        {
            title: "Inactive",
            value: inactive,
            description: "Needs re-engagement",
            icon: XCircle,
            color: "#dc2626",
            background: "#fef2f2",
        },
        {
            title: "Industries",
            value: dashboardData?.totalIndustries ?? 0,
            description: "Sectors covered",
            icon: Layers,
            color: "#9333ea",
            background: "#faf5ff",
        },
    ];

    const recentAccounts = dashboardData?.recentAccounts ?? [];
    const topIndustries = dashboardData?.topIndustries ?? [];

    const maxIndustryCount = Math.max(
        ...topIndustries.map((item) => item.accountCount),
        1
    );

    return (
        <div className="dashboard-page">

            <div className="welcome-section">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's your business overview.</p>
                </div>

                <Link to="/accounts" className="dashboard-view-btn">
                    View Accounts
                    <ArrowUpRight size={17} />
                </Link>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            <div className="stats-grid">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="stat-card" key={item.title}>
                            <div className="stat-info">
                                <p>{item.title}</p>

                                <h2>
                                    {loading ? "..." : item.value}
                                </h2>

                                <span className="stat-description">
                                    {item.description}
                                </span>
                            </div>

                            <div
                                className="stat-icon"
                                style={{
                                    color: item.color,
                                    background: item.background,
                                }}
                            >
                                <Icon size={23} />
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="dashboard-panels">

                {/* Recent Accounts */}

                <section className="dashboard-panel">
                    <div className="panel-header">
                        <div>
                            <h3>Recent Accounts</h3>
                        </div>

                        <Link to="/accounts" className="panel-view-link">
                            View all
                        </Link>
                    </div>

                    {loading ? (
                        <div className="empty-state">
                            <p>Loading accounts...</p>
                        </div>
                    ) : recentAccounts.length > 0 ? (
                        <div className="recent-accounts-list">
                            {recentAccounts.map((account) => (
                                <div
                                    className="recent-account-item"
                                    key={account.id}
                                >
                                    <div className="recent-account-avatar">
                                        {account.accountName
                                            ?.charAt(0)
                                            .toUpperCase()}
                                    </div>

                                    <div className="recent-account-info">
                                        <h4>{account.accountName}</h4>
                                        <p>{account.email}</p>
                                    </div>

                                    <span
                                        className={`account-status ${
                                            account.active
                                                ? "active"
                                                : "inactive"
                                        }`}
                                    >
                                        {account.active ? "Active" : "Inactive"}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <Building2 size={32} />
                            <p>No accounts available yet.</p>
                        </div>
                    )}
                </section>

                {/* Top Industries */}

                <section className="dashboard-panel top-industries-panel">
                    <div className="panel-header">
                        <div>
                            <h3>Top Industries</h3>
                        </div>
                    </div>

                    {loading ? (
                        <div className="empty-state">
                            <p>Loading industries...</p>
                        </div>
                    ) : topIndustries.length > 0 ? (
                        <div className="top-industries-list">
                            {topIndustries.map((item, index) => {
                                const percentage =
                                    (item.accountCount / maxIndustryCount) * 100;

                                return (
                                    <div
                                        className="top-industry-row"
                                        key={`${item.industry}-${index}`}
                                    >
                                        <span className="top-industry-name">
                                            {item.industry}
                                        </span>

                                        <div className="top-industry-progress">
                                            <div
                                                className="top-industry-progress-fill"
                                                style={{
                                                    width: `${percentage}%`,
                                                }}
                                            />
                                        </div>

                                        <strong className="top-industry-count">
                                            {item.accountCount}{" "}
                                            {item.accountCount === 1
                                                ? "account"
                                                : "accounts"}
                                        </strong>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <Layers size={32} />
                            <p>No industry data available yet.</p>
                        </div>
                    )}
                </section>

            </div>
        </div>
    );
}

export default Dashboard;
