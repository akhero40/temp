abstract class Vehicle{
    protected  int engine;
     protected  String model;
     protected int tyre;
     Vehicle(int engine,int tyre,String model){
        this.engine=engine;
        this.model=model;
        this.tyre=tyre;

     }
     Vehicle(){
        System.out.println("no arguments, super() is called by default");
     }
     
     void show(){
        System.out.println("vehcile start");
     }
     abstract void display();
      
     

}
class car extends Vehicle{
    car(int e,int t, String model){
        super(t,e,model);
    }
    // car(){

    // }
    void show(){
       super.show();
       // System.out.println("car started");
    }


    void display(){
        System.out.println("car has "+engine+" strke engine and "+tyre+" tyres and mode is "+model);
    }
void paint(){
        System.out.println("car is painted");
}
}

public class inherit {
    public static void main(String[] args) {
        car c1=new car(4,4,"breeza");
        //c1.display();
       // car c2=new car();
        c1.show();
       // c1.paint();
      //  Vehicle c3=new car(2,4,"alto");
       // c3.display();
       // c3.paint();//c3.paaint doesn't work, paint isn't present in vehicle class.
      // c3.show();//here show() of car class only works.



        
    }
}
                                                                             