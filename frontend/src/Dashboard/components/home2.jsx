import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import {
  BanknotesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/solid";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import api from "../../../utils/axiosInstance"; // axios instance

function Home() {
  const { user } = useContext(UserContext);
  const [data, setData] = useState({
    totalBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    recentTransactions: [],
  });
  const [loading, setLoading] = useState(false);

  const COLORS = ["#6b46c1", "#ef4444", "#f97316"]; // Balance, Expense, Income

  const formatMoney = (val) =>
    `₹${Number(val || 0).toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  useEffect(() => {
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
        setData({ totalBalance, totalIncome, totalExpenses, recentTransactions });
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [user]);

  const stats = [
    {
      label: "Savings",
      value: formatMoney(data.totalBalance),
      gradient: "from-pink-500 to-red-500",
      icon: BanknotesIcon,
    },
    {
      label: "Total Income",
      value: formatMoney(data.totalIncome),
      gradient: "from-yellow-400 to-orange-500",
      icon: ArrowTrendingUpIcon,
    },
    {
      label: "Total Expense",
      value: formatMoney(data.totalExpenses),
      gradient: "from-green-400 to-emerald-600",
      icon: ArrowTrendingDownIcon,
    },
  ];

  const chartData = [
    { name: "Total Balance", value: data.totalBalance },
    { name: "Total Expenses", value: data.totalExpenses },
    { name: "Total Income", value: data.totalIncome },
  ];

  return (
    <main className="flex-1 p-6 md:p-8 overflow-y-auto">
      {/* Header */}
      <header className="bg-white shadow-sm rounded-xl p-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 leading-tight">
          Welcome, {user?.name || "Guest"} 👋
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

      {/* Transactions + Financial Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Recent Transactions</h2>
            <button className="text-sm text-indigo-600 hover:underline">See All →</button>
          </div>
          <ul className="space-y-4">
            {data.recentTransactions.slice(0, 5).map((txn, idx) => (
              <li key={idx} className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-700">{txn.title || txn.category}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(txn.date).toLocaleDateString()}
                  </p>
                </div>
                <p
                  className={`text-sm font-semibold ${
                    txn.type === "expense" ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {txn.type === "expense" ? "-" : "+"}${txn.amount}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Financial Overview */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Financial Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => formatMoney(val)} />
            </PieChart>
          </ResponsiveContainer>
          <p className="mt-4 text-lg font-bold text-gray-700">
            Total Balance: {formatMoney(data.totalBalance)}
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
