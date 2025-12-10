const employees = [
    { name: 'John', salary: { basic: 20000, bonus: 5000 } },
    { name: 'Alice', salary: { basic: 25000 } }, // No bonus field
    { name: 'Bob' }, // No salary field
    { name: 'Carol', salary: { basic: 30000, bonus: 10000 } }
];

function getEmployeeSalary(employeeName) {
  const employee = employees.find(emp => emp.name === employeeName);
  
  if (!employee) {
    return `Employee ${employeeName} not found`;
  }

  if (!employee.salary) {
    return `Salary details not available for ${employeeName}`;
  }

  const basic = employee.salary.basic || 0;
  const bonus = employee.salary.bonus || 0;

  return basic + bonus;
}
const a=getEmployeeSalary('Caro')
console.log(a);