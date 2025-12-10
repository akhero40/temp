// write your JS code here
const employees = [
   { name: 'John', salary: { basic: 20000, bonus: 5000 } },
   { name: 'Alice', salary: { basic: 25000 } }, // No bonus field
   { name: 'Bob' }, // No salary field
   { name: 'Carol', salary: { basic: 30000, bonus: 10000 } }
];
function getEmployeeSalary(empName){
    var i=0;
    employees.forEach((emp)=>{
        if(emp.name==empName){
             i=1;
            if(!emp.salary){
                console.log("no salary")
            }
            else{
                var sal=emp.salary.basic;
                if(emp.salary.bonus){
                    sal=sal+emp.salary.bonus
                }
                console.log(sal);
                
            }
        }
       
    })
     if(i==0){
            console.log("no user found");
        }

}
getEmployeeSalary("Carol")