import express from 'express';
import {AddExpense, getAllExpenses, DownloadExcel, deleteExpense} from '../controllers/Expense.controller.js'

const router=express.Router();

router.post('/add', AddExpense);
router.get('/get', getAllExpenses);
router.get('/downloadexcel', DownloadExcel);
router.delete('/:id', deleteExpense);

export default router;