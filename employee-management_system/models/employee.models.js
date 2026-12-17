import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true,"Please enter employee name"],
        trim:true,
    },
    email: {
        type: String,
        required:[true,"Please enter employee email"],
        unique:true,
        lowercase:true,
    },
    department : {
        type: String,
        required:[true,"Please enter employee department"],
    },
    salary : {
        type: Number,
        required:[true,"Please enter employee salary"],
        min :0
    },

})
const Employee = mongoose.model("Employees",employeeSchema);