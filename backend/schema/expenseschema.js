import mongoose from 'mongoose';

const Expense = new mongoose.Schema({
    UserId: {
        type: String,
        required:true,
    },
    icon: {
        type: String,
    },
    category:{
        type: String,
        required:true,
    },
    amount:{
        type: String,
        required:true,
    },
    date:{
        type: Date,
        default:Date.now
    }},
    {
        timestamps:true
    }
);

const expense= mongoose.model("Expense",Expense)

export default expense;