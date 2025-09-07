import mongoose from 'mongoose';

const Income = new mongoose.Schema({
    UserId: {
        type: String,
        required:true,
    },
    icon: {
        type: String,
    },
    source:{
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

const income= mongoose.model("Income",Income)

export default income;