import express from 'express';
import {getDashboardData} from '../controllers/Dashboard.controller.js'

const router=express.Router();

router.get('/', getDashboardData);


export default router;