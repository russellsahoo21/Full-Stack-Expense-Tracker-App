import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import {
  BanknotesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/solid";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import api from "../../../utils/axiosInstance"; // axios instance

function Expense() {
  const { user } = useContext(UserContext);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [expenseData, setExpenseData] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    totalBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    recentTransactions: [],
  });

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    icon: "",
    category: "",
    amount: "",
    date: "",
  });

  const formatMoney = (val) =>
    `₹${Number(val || 0).toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  // Fetch expense data for BarChart
  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const res = await api.get("/expense/get");
      const recentExpenses = res.data || [];
      const chartData = recentExpenses.map((item) => ({
        date: new Date(item.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        amount: item.amount,
        category: item.category,
      }));
      setExpenseData(chartData);
    } catch (err) {
      console.error("Expense fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard data
  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await api.get("/dashboard");
      const {
        totalBalance = 0,
        totalIncome = 0,
        totalExpenses = 0,
        recentTransactions = [],
      } = res.data;
      setDashboardData({
        totalBalance,
        totalIncome,
        totalExpenses,
        recentTransactions,
      });
    } catch (err) {
      console.error("Dashboard fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
    fetchDashboard();
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    console.log(formData);
    try {
      await api.post("/expense/add", formData);
      setShowModal(false);
      setFormData({ icon: "", category: "", amount: "", date: "" });
      fetchExpenses();
      fetchDashboard();
    } catch (err) {
      console.error("Expense add failed:", err.response?.data || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const stats = [
    {
      label: "Savings",
      value: formatMoney(dashboardData.totalBalance),
      gradient: "from-pink-500 to-red-500",
      icon: BanknotesIcon,
    },
    {
      label: "Total Income",
      value: formatMoney(dashboardData.totalIncome),
      gradient: "from-yellow-400 to-orange-500",
      icon: ArrowTrendingUpIcon,
    },
    {
      label: "Total Expense",
      value: formatMoney(dashboardData.totalExpenses),
      gradient: "from-green-400 to-emerald-600",
      icon: ArrowTrendingDownIcon,
    },
  ];

  return (
    <main className="flex-1 p-6 md:p-8 overflow-y-auto">
      {/* Header */}
      <header className="bg-white shadow-sm rounded-xl p-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 leading-tight">
          Your Expense Section
        </h1>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {stats.map(({ label, value, gradient, icon: Icon }) => (
          <div
            key={label}
            className={`bg-gradient-to-r ${gradient} text-white p-6 rounded-xl shadow-md transform hover:scale-[1.03] transition duration-200 flex items-center gap-4`}
          >
            <div className="bg-white/20 p-3 rounded-lg">
              <Icon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-medium mb-1">{label}</h3>
              <p className="text-3xl font-bold">{value}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Chart */}
      <div className="w-full my-10">
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Expense Overview</h2>
          <div className="h-80">
            {loading ? (
              <p className="text-center text-gray-500">Loading...</p>
            ) : expenseData.length === 0 ? (
              <p className="text-center text-gray-400">No expense data available</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={expenseData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <defs>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <Bar
                    dataKey="amount"
                    fill="url(#expenseGradient)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg hover:bg-red-700 transition text-2xl"
        aria-label="Add Expense"
      >
        +
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/80 bg-opacity-40 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 bg-white text-gray-400 hover:text-gray-600 hover:shadow-lg transition-colors text-xl rounded-full p-3 shadow-md"
            >
              ✕
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Add Expense</h2>
              <p className="text-gray-500 text-sm mt-1">Track your spending with ease</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md mx-auto">
              <div className="flex gap-2 w-full">
                {/* Icon preview */}
                <span className="w-12 flex items-center justify-center rounded-lg border border-gray-300 bg-red-50 text-gray-400 text-2xl">
                  {formData.icon || "📎"}
                </span>

                {/* Category Select */}
                <select
                  name="category"
                  value={formData.category}
                  onChange={(e) => {
                    const category = e.target.value;
                    let icon = "";
                    switch (category) {
                      case "Food":
                        icon = "🍔";
                        break;
                      case "Transport":
                        icon = "🚌";
                        break;
                      case "Shopping":
                        icon = "🛍️";
                        break;
                      case "Other":
                        icon = "📎";
                        break;
                      default:
                        icon = "📎";
                    }
                    setFormData({ ...formData, category, icon });
                  }}
                  className="flex-1 border border-gray-300 rounded-lg px-2 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                >
                  <option value="">Expense Category</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Amount Input */}
              <input
                type="number"
                id="amount"
                name="amount"
                placeholder="Amount (e.g., 1200)"
                value={formData.amount}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-2 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
              />

              {/* Date Input */}
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-2 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
              />

              <button
                type="submit"
                disabled={submitting}
                className={`w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold rounded-lg py-3 transition-colors shadow-lg mt-4 ${
                  submitting
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:from-red-700 hover:to-red-600"
                }`}
              >
                {submitting ? "Adding..." : "+ Add Expense"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Expense History */}
      <section className="bg-white rounded-xl shadow-md p-6 mt-10">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Expense History</h2>
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : expenseData.length === 0 ? (
          <p className="text-center text-gray-400">No expense records found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-3 px-4 text-gray-600 font-semibold text-left">Date</th>
                  <th className="py-3 px-4 text-gray-600 font-semibold text-left">Category</th>
                  <th className="py-3 px-4 text-gray-600 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenseData.map((expense, idx) => (
                  <tr
                    key={idx}
                    className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition-colors`}
                  >
                    <td className="py-3 px-4">{expense.date}</td>
                    <td className="py-3 px-4">{expense.category || "Others"}</td>
                    <td className="py-3 px-4 text-right font-semibold text-red-500">
                      {formatMoney(expense.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Expense;
