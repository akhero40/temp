

class student{
int age;
int roll;
student(){
    age=0;
    roll=0;
}
student(int x,int roll){
    age=x;
    this.roll=roll;
}
student(student s1){
    this.age=s1.age;
    this.roll=s1.roll;
}
void printall(){
    System.out.println(age);
    System.out.println(roll);
}

}
public class classes{

    public static void main(String[] args) {
        student s1=new student();
        student s2=new student(17,454);
        student s3=new student(s2);
        s3.printall();
    }
}
//static variables of classes are stored in meta space not in heap or stack.
//the memory of meta space is shared by all other objects.
//to acccess the meta space memory:--  Student.school_name, where student is calss and shool name is static var;
//another method(not used basically):- s1.scool_name=" vig schhol", if this object changes the static var then it is changed for all other objects.
//the main function is made static, so that jvm calls it using class like we did with Student.school_name; so making it static jvm can acces the main function using class name and with out making the object.
//constructor can't be made with static bcz constructor are associated with objects, and so we cannot also write this.school_name as school_name is static.
//when the class is load in memeory, a static block is called first, where you can intialize static variables:- static
//never use a non static var in static function, because staic var or functions are loaded first in memeory, wven without making objects of the classe. and for non static var, object is needed.