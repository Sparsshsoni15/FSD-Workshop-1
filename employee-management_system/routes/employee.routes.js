import express from "express";
const router = express.Router();
import {getEmployee,createEmployee,getEmployeeById,updateEmployee,deleteEmployee} from "../controllers/employee.js"


router.get("/",getEmployee)
router.post("/",createEmployee)
router.get("/:id",getEmployeeById)
router.put("/:id",updateEmployee)
router.delete("/:id",deleteEmployee)

export default router