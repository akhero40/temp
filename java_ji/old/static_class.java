

class Student{

    
    int age;
    static String name="hell_school";
    static class Address{
        static int g=8;
        int ab;
        Address(int x){
            ab=x;
        }
        void printkr(){
            System.out.println(ab);
        }

    }
    }


public class static_class{
    public static void main(String[] args) {
        System.out.println(Student.name);//here see the static was loaded before even making the object.

        System.out.println(Student.Address.g);//here g is also static so we dont need to make a object for it
        Student.Address on = new Student.Address(5);
        on.printkr();
        
    }
}