import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
// import "../public/assets/logo.svg";

const chartData = [
  { month: "Jan", income: 18000, expense: 12000 },
  { month: "Feb", income: 22000, expense: 15000 },
  { month: "Mar", income: 30000, expense: 20000 },
  { month: "Apr", income: 25000, expense: 17000 },
  { month: "May", income: 12000, expense: 28000 },
  { month: "Jun", income: 28000, expense: 19000 },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    setIsAuthenticated(auth === "true");
  }, []);

  const handleLogin = () => {
    if (email === "admin@test.com" && password === "123456") {
      localStorage.setItem("auth", "true");
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm w-full max-w-md p-8">
          <h1 className="text-2xl font-semibold mb-6">Login</h1>

          <input
            className="w-full border rounded-lg p-3 mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full border rounded-lg p-3 mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <div className="text-red-500 text-sm mb-3">{error}</div>}

          <button
            onClick={handleLogin}
            className="w-full bg-black text-white rounded-lg p-3 transition hover:opacity-80"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div
        className={`fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside
        className={`fixed md:static z-50 bg-white w-64 min-h-screen shadow-sm transform transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 font-bold text-xl">
          <img
            src="../public/assets/logo.svg"
            alt="Logo"
            className="w-[100%] h-[100%] object-contain"
          />
        </div>

        <nav className="px-4 space-y-1 text-sm">
          {[
            "Dashboard",
            "Analytics",
            "Message",
            "My Wallet",
            "Credit Card",
          ].map((item) => (
            <div
              key={item}
              className="px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer transition"
            >
              {item}
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-4 md:p-8">
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-200"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <h1 className="text-2xl font-semibold">Overview</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300" />
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-black"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card title="My Balance" value="$49,426" />
          <Card title="Monthly Spending" value="$22,189" />
          <Card title="Budget Usage" value="$34,740" />
        </div>

        <section className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="font-semibold mb-4">Cash Breakdown</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold mb-4">Transactions History</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="pb-3">Activity</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {[
                  {
                    name: "Figma Premium",
                    date: "10 Jan 2025",
                    amount: "$4,980",
                    status: "Completed",
                  },
                  {
                    name: "Adobe Illustrator",
                    date: "25 Feb 2025",
                    amount: "$3,558",
                    status: "Pending",
                  },
                ].map((tx) => (
                  <tr
                    key={tx.name}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-3">{tx.name}</td>
                    <td>{tx.date}</td>
                    <td>{tx.amount}</td>
                    <td
                      className={
                        tx.status === "Completed"
                          ? "text-green-500"
                          : "text-orange-500"
                      }
                    >
                      {tx.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 transition hover:shadow-md">
      <div className="text-gray-500 text-sm">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </div>
  );
}
