const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3000;

// MongoDB connection URL
const url = 'mongodb://localhost:27017';
const dbName = 'CompanyDB';

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
let db;
MongoClient.connect(url, { useUnifiedTopology: true })
  .then(client => {
    db = client.db(dbName);
    console.log('Connected to MongoDB');
  })
  .catch(err => console.error('Failed to connect to MongoDB', err));

// Employee Routes

// /seed-employees → Insert at least 6 sample employees into the employees collection.
app.get('/seed-employees', async (req, res) => {
  const employees = [
    { empid: 1, name: 'John Doe', salary: 50000, deptid: 1 },
    { empid: 2, name: 'Jane Smith', salary: 55000, deptid: 1 },
    { empid: 3, name: 'Bob Johnson', salary: 60000, deptid: 2 },
    { empid: 4, name: 'Alice Brown', salary: 65000, deptid: 2 },
    { empid: 5, name: 'Charlie Wilson', salary: 70000, deptid: 3 },
    { empid: 6, name: 'Diana Davis', salary: 75000, deptid: 3 }
  ];
  try {
    await db.collection('employees').insertMany(employees);
    res.send('Sample employees inserted');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /view-employees → Display all employees.
app.get('/view-employees', async (req, res) => {
  try {
    const employees = await db.collection('employees').find({}).toArray();
    res.json(employees);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /add-employee/:id/:name/:salary/:deptid → Add a single employee using URL parameters.
app.get('/add-employee/:id/:name/:salary/:deptid', async (req, res) => {
  const { id, name, salary, deptid } = req.params;
  try {
    await db.collection('employees').insertOne({ empid: parseInt(id), name, salary: parseInt(salary), deptid: parseInt(deptid) });
    res.send('Employee added');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /delete-employee/:id → Delete an employee with the given empid.
app.get('/delete-employee/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.collection('employees').deleteOne({ empid: parseInt(id) });
    res.send('Employee deleted');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /delete-employee-lt/:id → Delete all employees whose empid is less than the given value.
app.get('/delete-employee-lt/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.collection('employees').deleteMany({ empid: { $lt: parseInt(id) } });
    res.send('Employees deleted');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /update-salary/:id/:amount → Update the salary of an employee with the given empid.
app.get('/update-salary/:id/:amount', async (req, res) => {
  const { id, amount } = req.params;
  try {
    await db.collection('employees').updateOne({ empid: parseInt(id) }, { $set: { salary: parseInt(amount) } });
    res.send('Salary updated');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /update-salary-range/:id/:amount → Increase the salary of all employees whose empid is greater than or equal to the given value.
app.get('/update-salary-range/:id/:amount', async (req, res) => {
  const { id, amount } = req.params;
  try {
    await db.collection('employees').updateMany({ empid: { $gte: parseInt(id) } }, { $inc: { salary: parseInt(amount) } });
    res.send('Salaries updated');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /search-employee/:name → Find employees by name.
app.get('/search-employee/:name', async (req, res) => {
  const { name } = req.params;
  try {
    const employees = await db.collection('employees').find({ name: new RegExp(name, 'i') }).toArray();
    res.json(employees);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Department Routes

// /seed-departments → Insert at least 3 sample departments into the departments collection.
app.get('/seed-departments', async (req, res) => {
  const departments = [
    { deptid: 1, name: 'HR' },
    { deptid: 2, name: 'Engineering' },
    { deptid: 3, name: 'Sales' }
  ];
  try {
    await db.collection('departments').insertMany(departments);
    res.send('Sample departments inserted');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /view-departments → Display all departments.
app.get('/view-departments', async (req, res) => {
  try {
    const departments = await db.collection('departments').find({}).toArray();
    res.json(departments);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /add-department/:id/:name → Add a new department.
app.get('/add-department/:id/:name', async (req, res) => {
  const { id, name } = req.params;
  try {
    await db.collection('departments').insertOne({ deptid: parseInt(id), name });
    res.send('Department added');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /delete-department/:id → Delete a department with the given deptid.
app.get('/delete-department/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.collection('departments').deleteOne({ deptid: parseInt(id) });
    res.send('Department deleted');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// /update-department/:id/:newname → Update the name of a department.
app.get('/update-department/:id/:newname', async (req, res) => {
  const { id, newname } = req.params;
  try {
    await db.collection('departments').updateOne({ deptid: parseInt(id) }, { $set: { name: newname } });
    res.send('Department updated');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
