import express from 'express';
import {AddIncome, getAllIncome, DownloadExcel, deleteIncome} from '../controllers/Income.controller.js'

const router=express.Router();

router.post('/add', AddIncome);
router.get('/get', getAllIncome);
router.get('/downloadexcel', DownloadExcel);
router.delete('/:id', deleteIncome);

export default router;