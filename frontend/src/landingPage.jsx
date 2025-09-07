import React, { useState } from "react";
import "./landingPage.css";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="p-6 bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-trending-up h-6 w-6 text-white"
                aria-hidden="true"
              >
                <path d="M16 7h6v6"></path>
                <path d="m22 7-8.5 8.5-5-5L2 17"></path>
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-800">
              ExpenseTracker
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("features")}
              className="text-gray-600 hover:text-red-500 transition-colors duration-200"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("why-choose")}
              className="text-gray-600 hover:text-red-500 transition-colors duration-200"
            >
              Why Choose Us
            </button>
            <button className="bg-red-500 text-white py-2 px-4 rounded-full hover:bg-red-600 transition-colors duration-200">
              Sign up with email
            </button>
          </nav>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white p-4 rounded-lg shadow-lg">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection("features")}
                className="text-gray-600 hover:text-red-500 transition-colors duration-200 py-2"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("why-choose")}
                className="text-gray-600 hover:text-red-500 transition-colors duration-200 py-2"
              >
                Why Choose Us
              </button>
              <button className="bg-red-500 text-white py-2 px-4 rounded-full hover:bg-red-600 transition-colors duration-200">
                Sign up with email
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Hero Section */}
      <main className="main-hero-bg py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
              Take Control of Your Financial Future
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Track expenses, monitor income, and visualize your financial health
              with our comprehensive expense tracking solution. Make informed
              decisions with powerful analytics and insights.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start mb-8">
              <button className="bg-red-500 text-white font-semibold py-3 px-6 rounded-full hover:bg-red-600 transition-colors duration-200">
                Start Tracking Now &rarr;
              </button>
              <button className="text-gray-700 font-semibold py-3 px-6 rounded-full border border-gray-400 hover:bg-gray-100 transition-colors duration-200">
                View Demo
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-800">100%</p>
                <p className="text-gray-500">Free to Use</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">&infin;</p>
                <p className="text-gray-500">Transactions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">24/7</p>
                <p className="text-gray-500">Available</p>
              </div>
            </div>
          </div>

          {/* Right Image/Mockup */}
          <div className="relative flex justify-center md:justify-end">
            <div className="w-full max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGRhc2hib2FyZCUyMGNoYXJ0c3xlbnwxfHx8fDE3NTcxNjUwMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Financial Dashboard with Charts"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
            <div className="absolute top-1/4 right-0 transform translate-x-1/2 -translate-y-1/2 px-4 py-2 bg-green-100 border border-green-200 rounded-lg shadow-lg animate-pulse">
              <p className="text-sm font-semibold text-green-700">
                + $2,450 Income
              </p>
            </div>
            <div className="absolute bottom-1/4 left-0 transform -translate-x-1/2 translate-y-1/2 px-4 py-2 bg-red-100 border border-red-200 rounded-lg shadow-lg animate-pulse">
              <p className="text-sm font-semibold text-red-700">
                - $891 Expenses
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Everything You Need to Manage Your Finances
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            Powerful features designed to give you complete control over your
            financial life
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-trending-up h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M16 7h6v6"></path>
                    <path d="m22 7-8.5 8.5-5-5L2 17"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Track Income & Expenses
              </h3>
              <p className="text-gray-500">
                Monitor your financial flow with detailed categorization and
                real-time updates.
              </p>
            </div>
            {/* Feature Card 2 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chart-pie h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"></path>
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Visual Analytics
              </h3>
              <p className="text-gray-500">
                Beautiful charts and graphs to understand your spending patterns
                at a glance.
              </p>
            </div>
            {/* Feature Card 3 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chart-column h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                    <path d="M18 17V9"></path>
                    <path d="M13 17V5"></path>
                    <path d="M8 17v-3"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Time-based Reports
              </h3>
              <p className="text-gray-500">
                Compare your financial performance across different time
                periods.
              </p>
            </div>
            {/* Feature Card 4 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-dollar-sign h-6 w-6"
                    aria-hidden="true"
                  >
                    <line x1="12" x2="12" y1="2" y2="22"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Budget Management
              </h3>
              <p className="text-gray-500">
                Set budgets and track your progress towards financial goals.
              </p>
            </div>
            {/* Feature Card 5 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Secure & Private
              </h3>
              <p className="text-gray-500">
                Your financial data is protected with industry-standard security
                measures.
              </p>
            </div>
            {/* Feature Card 6 */}
            <div className="feature-card p-6 bg-white rounded-lg border border-gray-200 text-left transition-transform transform hover:scale-105 duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-smartphone h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
                    <path d="M12 18h.01"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Responsive Design
              </h3>
              <p className="text-gray-500">
                Access your financial dashboard from any device, anywhere,
                anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Why Choose ExpenseTracker?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our comprehensive solution provides everything you need to take
              control of your finances, with an intuitive interface and powerful
              analytics.
            </p>
            <ul className="space-y-4 text-left">
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Comprehensive financial overview dashboard</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Category-based expense and income tracking</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Interactive charts and visualizations</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Time-based financial analysis</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Easy-to-use forms for quick data entry</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 20l-7-7 2.12-2.12 4.88 4.88 11.26-11.26 2.12 2.12z" />
                </svg>
                <span>Real-time financial health monitoring</span>
              </li>
            </ul>
          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="income-card p-6 rounded-lg border-2 text-center transition-transform transform hover:scale-105 duration-200">
              <p className="text-3xl font-bold text-gray-800">$12,450</p>
              <p className="text-gray-600">Total Income</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-green-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2c-5.522 0-10 4.478-10 10s4.478 10 10 10 10-4.478 10-10-4.478-10-10-10zm1 14h-2v-8h2v8zm3-11h-2v11h2v-11zm3 8h-2v3h2v-3z" />
                </svg>
                <p className="text-sm font-semibold text-green-600">
                  +12% this month
                </p>
              </div>
            </div>
            <div className="expenses-card p-6 rounded-lg border-2 text-center transition-transform transform hover:scale-105 duration-200">
              <p className="text-3xl font-bold text-gray-800">$8,230</p>
              <p className="text-gray-600">Total Expenses</p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2c-5.522 0-10 4.478-10 10s4.478 10 10 10 10-4.478 10-10-4.478-10-10-10zm1 14h-2v-8h2v8zm3-11h-2v11h2v-11zm3 8h-2v3h2v-3z" />
                </svg>
                <p className="text-sm font-semibold text-red-600">
                  -5% this month
                </p>
              </div>
            </div>
            <div className="savings-card md:col-span-2 p-6 rounded-lg border-2 text-center transition-transform transform hover:scale-105 duration-200">
              <p className="text-3xl font-bold text-gray-800">$4,220</p>
              <p className="text-gray-600">Net Savings</p>
              <div className="flex items-center justify-center space-x-2 mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2c-5.522 0-10 4.478-10 10s4.478 10 10 10 10-4.478 10-10-4.478-10-10-10zm-1 14h-2v-8h2v8zm3-11h-2v11h2v-11zm3 8h-2v3h2v-3z" />
                </svg>
                <p className="text-sm font-semibold text-gray-500">
                  Goal: <span className="text-gray-700 font-semibold">$5,000</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-bg py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Transform Your Financial Life?
          </h2>
          <p className="text-lg mb-8">
            Join thousands who have taken control of their finances with
            ExpenseTracker
          </p>
          <button className="cta-button font-semibold py-3 px-8 rounded-full">
            Get Started Now - It's Free &rarr;
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-bg text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-trending-up h-6 w-6 text-white"
                aria-hidden="true"
              >
                <path d="M16 7h6v6"></path>
                <path d="m22 7-8.5 8.5-5-5L2 17"></path>
              </svg>
            </div>
            <span className="text-xl font-bold text-white">ExpenseTracker</span>
          </div>
          <p className="text-sm">
            &copy; 2024 ExpenseTracker. Take control of your financial future.
          </p>
        </div>
      </footer>
    </>
  );
}