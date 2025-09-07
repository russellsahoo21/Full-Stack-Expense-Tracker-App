import model from '../schema/userschema.js';
import expense from '../schema/expenseschema.js';


export const AddExpense = async (req, res) => {
    // const userId = req.user.id;
    try {
        const { icon, category, amount, date } = req.body;
        // Validation: Check for missing fields
        if (!category || !amount || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newExpense = new expense({
            UserId: req.user.id,
            icon,
            category,
            amount,
            date: new Date(date)
        });
        console.log("Saved");
        await newExpense.save();
        res.status(200).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }

};

export const getAllExpenses = async (req, res) => {
    const UserId = req.user.id;
    try {
        const all_expenses = await expense.find({ UserId }).sort({ date: -1 });
        res.json(all_expenses);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export const deleteExpense = async (req, res) => {
    try {
        await expense.findByIdAndDelete(req.params.id);
        res.json({ message: "Income deleted successfully" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error" });
    }
};

export const DownloadExcel = async (req, res) => { };
