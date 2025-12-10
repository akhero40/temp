class student{
    private int roll;
    private String name;
    public int age;
    private static int studentCount=0;
    public student(int roll,String n){
             this.roll=roll;
             name=n;
             studentCount++;
    }
    public student(){
        roll=0;
        name="no name";
        studentCount++;
    }
    public student(student s1){
        roll=s1.roll;
        name=s1.name;
        age=s1.age;
        studentCount++;
    }
    public void display(){
        System.out.println(name);
        System.out.println(roll);
        System.out.println(age);
         System.out.println(studentCount);
    }
    public int rolling(){
        return roll;
    }
    public String all(){
        return "hte name is"+name+" and the roll number is "+roll+" and age is "+age;
    }

}

public class classes{
    public static void main(String[] args) {
        student s1=new student(21,"ayush"); 
        
        s1.age=21;
       s1.display();
        student s2=new student(32,"anaitik");
       
        s2.age=56;
        s2.display();

        student s3=new student();
        s3.display();
        student s4=new student(s1);
        
        s4.display();
    }
}