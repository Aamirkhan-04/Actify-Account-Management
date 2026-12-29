
import { useEffect, useState } from "react";
import axios from "axios";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Building2,
    MoreHorizontal,
} from "lucide-react";

const API_URL = "https://actify-account-management.onrender.com/api/accounts";

const initialForm = {
    accountName: "",
    email: "",
    phone: "",
    website: "",
    industry: "",
    active: true,
    remark: "",
};

function Account() {
    const [accounts, setAccounts] = useState([]);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [openMenuId, setOpenMenuId] = useState(null);
    const [selectedAccountId, setSelectedAccountId] = useState(null);


    const fetchAccounts = async (keyword = "") => {
        try {
            setLoading(true);
            setError("");

            const response = keyword.trim()
                ? await axios.get(`${API_URL}/search`, {
                    params: { keyword: keyword.trim() },
                })
                : await axios.get(API_URL);

            setAccounts(response.data);
        } catch (err) {
            setError("Unable to load accounts. Please check your backend server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchAccounts(search);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleEdit = (account) => {
        setFormData({
            accountName: account.accountName || "",
            email: account.email || "",
            phone: account.phone || "",
            website: account.website || "",
            industry: account.industry || "",
            active: account.active ?? true,
            remark: account.remark || "",
        });

        setSelectedAccountId(account.id);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this account?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(`${API_URL}/${id}`);
            await fetchAccounts(search);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete account. Please try again."
            );
        }
    };
    const handleCreate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");

            if (selectedAccountId) {
                await axios.put(
                    `${API_URL}/${selectedAccountId}`,
                    formData
                );
            } else {
                await axios.post(API_URL, formData);
            }

            setShowModal(false);
            setFormData(initialForm);
            setSelectedAccountId(null);

            await fetchAccounts(search);
        } catch (err) {
            const message =
                err.response?.data?.message ||
                (selectedAccountId
                    ? "Unable to update account. Please try again."
                    : "Unable to create account. Please try again.");

            setError(message);
        } finally {
            setSaving(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setFormData(initialForm);
        setSelectedAccountId(null);
        setError("");
    };

    return (
        <div className="account-page">
            <div className="account-page-heading">
                <div>
                    <h2>Accounts</h2>
                    <p>Here's a list of your accounts.</p>
                </div>

                <button
                    className="create-account-btn"
                    onClick={() => {
                        setError("");
                        setShowModal(true);
                    }}
                >
                    <Plus size={18} />
                    Create
                </button>
            </div>

            <div className="account-table-card">
                <div className="account-toolbar">
                    <div className="account-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search Here..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <span className="account-count">
                        {accounts.length} Accounts
                    </span>
                </div>

                {error && !showModal && (
                    <div className="account-error">{error}</div>
                )}

                <div className="table-responsive">
                    <table className="account-table">
                        <thead>
                            <tr>
                                <th>Account Name</th>
                                <th>Email</th>
                                <th>Phone No</th>
                                <th>Website</th>
                                <th>Industry</th>
                                <th>Account Status</th>
                                <th>Remark</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="8" className="table-message">
                                        Loading accounts...
                                    </td>
                                </tr>
                            ) : accounts.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="table-message">
                                        <Building2 size={30} />
                                        <span>No accounts found.</span>
                                    </td>
                                </tr>
                            ) : (
                                accounts.map((account) => (
                                    <tr key={account.id}>
                                        <td className="account-name-cell">
                                            {account.accountName}
                                        </td>
                                        <td>{account.email}</td>
                                        <td>{account.phone || "-"}</td>
                                        <td>
                                            {account.website ? (
                                                <a
                                                    href={
                                                        /^https?:\/\//i.test(account.website)
                                                            ? account.website
                                                            : `https://${account.website}`
                                                    }
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="website-link"
                                                >
                                                    {account.website}
                                                </a>
                                            ) : (
                                                "-"
                                            )}
                                        </td>
                                        <td>{account.industry || "-"}</td>
                                        <td>
                                            <span
                                                className={`status-badge ${account.active ? "active" : "inactive"
                                                    }`}
                                            >
                                                {account.active ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td>{account.remark || "-"}</td>
                                        <td>
                                            <div className="table-actions">
                                                <div className="action-menu-container">
                                                    <button
                                                        title="Actions"
                                                        className="action-menu-btn"
                                                        onClick={() =>
                                                            setOpenMenuId(
                                                                openMenuId === account.id ? null : account.id
                                                            )
                                                        }
                                                    >
                                                        <MoreHorizontal size={19} />
                                                    </button>

                                                    {openMenuId === account.id && (
                                                        <div className="action-dropdown">
                                                            <button
                                                                onClick={() => {
                                                                    handleEdit(account);
                                                                    setOpenMenuId(null);
                                                                }}
                                                            >
                                                                <Pencil size={15} />
                                                                Edit
                                                            </button>

                                                            <button
                                                                onClick={() => {
                                                                    handleDelete(account.id);
                                                                    setOpenMenuId(null);
                                                                }}
                                                            >
                                                                <Trash2 size={15} />
                                                                Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="account-modal">
                        <div className="modal-header">
                            <div>
                                <h3>{selectedAccountId ? "Edit Account" : "Create Account"}</h3>
                                <p>Enter the account details below.</p>
                            </div>

                            <button className="modal-close" onClick={closeModal}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleCreate}>
                            <div className="account-form-grid">
                                <div className="form-group">
                                    <label>Account Name *</label>
                                    <input
                                        name="accountName"
                                        value={formData.accountName}
                                        onChange={handleInputChange}
                                        placeholder="Enter account name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter email address"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone No</label>
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Enter phone number"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Website</label>
                                    <input
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        placeholder="Enter website"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Industry</label>
                                    <input
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleInputChange}
                                        placeholder="Enter industry"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Account Status</label>
                                    <select
                                        name="active"
                                        value={String(formData.active)}
                                        onChange={(e) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                active: e.target.value === "true",
                                            }))
                                        }
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>

                                <div className="form-group full-width">
                                    <label>Remark</label>
                                    <textarea
                                        name="remark"
                                        value={formData.remark}
                                        onChange={handleInputChange}
                                        placeholder="Enter remark"
                                        rows="3"
                                    />
                                </div>
                            </div>

                            {error && <div className="account-error">{error}</div>}

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="create-account-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : selectedAccountId
                                            ? "Update Account"
                                            : "Create Account"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Account;
