

class Student{

    
    int age;
    static String name="hell_school";
    static int wel;
    static String vel;
    static{//this is a static block which get memory just as class is stored in memory.
wel=10;
vel="anuragSingh";
System.out.println(wel+vel);
    }
    static void printkr(){
        //System.out.println(age);//we called nonstatic var in static function, the age will get memeory only when an object is made while this static has already got the memory, so this function thinks there is no age.
        // System.out.println(name);
        // System.out.println(wel+vel);
    }
}

public class statics{
    public static void main(String[] args) {
        // System.out.println(Student.name);//here see the static was loaded before even making the object.
        Student.printkr();
        System.out.println("");
    }
}