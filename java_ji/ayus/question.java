class employee{
    String name;
    int employeeId;
    employee(String n,int id){
        name=n;
        employeeId=id;
    }
    void displayBasicInfo(){
        System.out.println("the name is"+ name +"and id "+ employeeId);
    }
    String getRole(){
        return "Generic Employee";
    }

}
class manager extends employee{
    String dept;

  manager(String dept,String n, int id) {
    super(n,id);
        this.dept = dept;
    }
    
    String getRole(){
        return "Manager of "+dept+" department";
    }
    void displayDetails(){
        System.out.println(super.getRole());
        System.out.println(getRole());

    }
}
class seniorManager extends manager{
    int teamSize;

    public seniorManager(int teamSize, String dept, String n, int id) {
        super(dept, n, id);
        this.teamSize = teamSize;
    }
    String getRole(){
        return "Senior manager of team size "+teamSize+" team members in "+dept+" department";
    }
    void displayDetails(){
        super.displayDetails();
        System.out.println(getRole());

0.
    }

}

public class question{
    public static void main(String[] args) {
        seniorManager m=new seniorManager(4,"development","ayush",231198);
        m.displayDetails();
        
    }
}