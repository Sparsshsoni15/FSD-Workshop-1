import express from 'express'

const app = express();
const PORT = 5000;

app.use(express.json());


app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

//GET /
app.get("/", (req, res) => {
    res.send(`
    <h1>welcome to ABC company</h1>
    <p>employee directory application</p>
    `)

});

//GET /contact
app.get("/contact", (req, res) => {
    res.send(`
    <h1>ABC Company</h1>
    <p>office address: Ghaziabad, Uttar Pradesh</p>
    <p>working hours: 9AM to 6PM </p>
    `)
});

//get all employees
app.get("/employees", (req, res) => {
    const { department } = req.query;

    if (department) {
        const filtered = employees.filter(
            emp => emp.department.toLowerCase() === department.toLowerCase()
        );
        return res.status(200).json(filtered);
    }

    res.status(200).json(employees);
})

//get employee by employees?department=IT
app.get("/employees?department=IT", (req, res) => {
    const { department } = req.query;

    if (department) {
        const filtered = employees.filter(
            emp => emp.department.toLowerCase() === department.toLowerCase()
        );
        return res.status(200).json(filtered);
    }

    res.status(200).json(employees);
})

//get employee by ID
app.get("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        })
    }

    res.status(200).json(employee);
});

//add employee
app.post("/employees", (req, res) => {
    const { id, name, department, designation, salary, leavesLeft } = req.body;

    if (
        id === undefined ||
        !name ||
        !department ||
        !designation ||
        salary === undefined ||
        leavesLeft === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (typeof salary !== "number" || salary <= 0) {
        return res.status(400).json({
            message: "Salary must be a positive number"
        });
    }

    if (employees.some(emp => emp.id === Number(id))) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    const newEmployee = {
        id: Number(id),
        name,
        department,
        designation,
        salary,
        leavesLeft
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// PUT: Update employee
app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    employees[index] = {
        ...employees[index],
        ...updates,
        id: employees[index].id
    };

    res.status(200).json({
        message: "Employee updated successfully",
        employee: employees[index]
    });
});

// DELETE: Delete employee
app.delete("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const deletedEmployee = employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully",
        employee: deletedEmployee[0]
    });
});

// Q4. Error handling middleware

// Invalid JSON error
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    next(err);
});

// Unknown route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// General server error
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express Server Running at http://localhost:${PORT}`);
});