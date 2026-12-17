import Employee from "../models/employee.models";
import { application } from "express"

//CREATE : add a new employee
//POST /api/v1/employee

export const createEmployee = async (req,res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({
            message:"Employee created successfully",
            data:employee
        })
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}


export const getEmployee = async (req,res) => {
    try {
        const employee = await Employee.find()
        res.status(200).json({
            message:"Employee found successfully",
            data:employee
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

export const getEmployeeById = async (req,res) => {
    try {
        const employee = await Employee.findById(req.params.id)
        if(!employee){
            return res.status(404).json({
                message:"Employee not found"
            })
        }
        res.status(201).json({
            message:`Employee ${req.params.id} found successfully`,
            data:employee
        })
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}

export const updateEmployee = async (req,res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id,req.body,
            {new:true,runValidators:true}
        )
        if(!employee){
            return res.status(404).json({
                message:"Employee not found"
            })
        }
        res.status(201).json({
            message:"Employee updated successfully",
            data:employee
        })
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}

export const deleteEmployee = async (req,res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id,req.body,{new:true,runValidators:true}
        )
        if(!employee){
            return res.status(404).json({
                message:"Employee not found"
            })
        }
        res.status(201).json({
            message:"Employee deleted successfully",
            data:employee
        })
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}
