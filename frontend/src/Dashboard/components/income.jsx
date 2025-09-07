import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import {
  BanknotesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/solid";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import api from "../../../utils/axiosInstance"; // axios instance

function Home() {
  const { user } = useContext(UserContext);

  const [loading, setLoading] = useState(false);

  // Separate states
  const [incomeData, setIncomeData] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    totalBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    recentTransactions: [],
  });

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    icon: "",
    source: "",
    amount: "",
    date: "",
  });

  const COLORS = ["#6b46c1", "#ef4444", "#f97316"]; // Balance, Expense, Income

  const formatMoney = (val) =>
    `₹${Number(val || 0).toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  // Fetch income data for BarChart
  const fetchIncome = async () => {
    setLoading(true);
    try {
      const res = await api.get("/income/get");
      const recentIncome = res.data || [];
      const chartData = recentIncome.map((item) => ({
        date: new Date(item.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        amount: item.amount,
        source: item.source,
      }));
      setIncomeData(chartData);
    } catch (err) {
      console.error("Income fetch failed:", err);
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
      setDashboardData({ totalBalance, totalIncome, totalExpenses, recentTransactions });
    } catch (err) {
      console.error("Dashboard fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncome();
    fetchDashboard();
  }, [user]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/income/add", formData);
      setShowModal(false);
      setFormData({ icon: "", source: "", amount: "", date: "" });
      fetchIncome(); // Refresh income data
      fetchDashboard(); // Refresh dashboard data
    } catch (err) {
      console.error("Income add failed:", err);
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

  const pieChartData = [
    { name: "Total Balance", value: dashboardData.totalBalance },
    { name: "Total Expenses", value: dashboardData.totalExpenses },
    { name: "Total Income", value: dashboardData.totalIncome },
  ];

  return (
    <main className="flex-1 p-6 md:p-8 overflow-y-auto">
      {/* Header */}
      <header className="bg-white shadow-sm rounded-xl p-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 leading-tight">
          Your Income Section
        </h1>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </header>

      {/* Stats Cards */}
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

      {/* Income Chart */}
      <div className="w-full my-10">
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Income Overview</h2>
          <div className="h-80">
            {loading ? (
              <p className="text-center text-gray-500">Loading...</p>
            ) : incomeData.length === 0 ? (
              <p className="text-center text-gray-400">No income data available</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={incomeData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9333ea" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#9333ea" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <Bar
                    dataKey="amount"
                    fill="url(#incomeGradient)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>



      {/* Floating Add Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg hover:bg-pink-700 transition text-2xl"
        aria-label="Add Income"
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
              <h2 className="text-2xl font-bold text-gray-800">Add Income</h2>
              <p className="text-gray-500 text-sm mt-1">Track your earnings with ease</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md mx-auto">
              <div className="flex gap-2 w-full">
                {/* Emoji placeholder */}
                <span className="w-12 flex items-center justify-center rounded-lg border border-gray-300 bg-purple-50 text-gray-400 text-2xl">
                  {formData.icon || "📎"}
                </span>

                {/* Income Source */}
                <select
                  name="source"
                  value={formData.source}
                  onChange={(e) => {
                    const source = e.target.value;
                    let icon = "";
                    switch (source) {
                      case "Salary":
                        icon = "💰";
                        break;
                      case "Freelance":
                        icon = "🖋️";
                        break;
                      case "Investments":
                        icon = "📈";
                        break;
                      case "Other":
                        icon = "📎";
                        break;
                      default:
                        icon = "📎";
                    }
                    setFormData({ ...formData, source, icon });
                  }}
                  className="flex-1 border border-gray-300 rounded-lg px-2 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                >
                  <option value="">Income Source</option>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Investments">Investments</option>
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
                className="w-full border border-gray-300 rounded-lg px-2 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              />

              {/* Date Input */}
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-2 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg py-3 hover:from-purple-700 hover:to-purple-600 transition-colors shadow-lg mt-4"
              >
                + Add Income
              </button>
            </form>

          </div>
        </div>
      )}


      {/* Income History */}
      <section className="bg-white rounded-xl shadow-md p-6 mt-10">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Income History</h2>
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : incomeData.length === 0 ? (
          <p className="text-center text-gray-400">No income records found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-3 px-4 text-gray-600 font-semibold text-left">Date</th>
                  <th className="py-3 px-4 text-gray-600 font-semibold text-left">Source</th>
                  <th className="py-3 px-4 text-gray-600 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {incomeData.map((income, idx) => (
                  <tr
                    key={idx}
                    className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition-colors`}
                  >
                    <td className="py-3 px-4">{income.date}</td>
                    <td className="py-3 px-4">{income.source}</td>
                    <td className="py-3 px-4 text-right font-semibold text-green-500">{formatMoney(income.amount)}</td>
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

export default Home;
