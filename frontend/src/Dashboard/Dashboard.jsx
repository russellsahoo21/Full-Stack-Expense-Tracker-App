import React from 'react'
import Sidebar from './components/sidebar'
import { Routes, Route } from 'react-router-dom'
import Home from './components/home'
import Income from './components/income'
import Expense from './components/expense'

function Dashboard() {
  return (
    <>
      <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="income" element={<Income />} />
          <Route path="expense" element={<Expense />} />
        </Routes>
    </>
  )
}

export default Dashboard
