import model from '../schema/userschema.js';
import income from '../schema/incomeschema.js';


export const AddIncome = async (req, res) => {
    // const userId = req.user.id;
    try {
        const { icon, source, amount, date } = req.body;
        // Validation: Check for missing fields
        if (!source || !amount || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newIncome = new income({
            UserId: req.user.id,
            icon,
            source,
            amount,
            date: new Date(date)
        });
        console.log("Saved");
        await newIncome.save();
        res.status(200).json(newIncome);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }

};

export const getAllIncome = async (req, res) => {
    const UserId = req.user.id;
    try {
        const all_income = await income.find({ UserId }).sort({ date: -1 });
        res.json(all_income);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export const deleteIncome = async (req, res) => {
    try {
        await income.findByIdAndDelete(req.params.id);
        res.json({ message: "Income deleted successfully" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error" });
    }
};

export const DownloadExcel = async (req, res) => { };
