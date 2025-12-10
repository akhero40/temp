abstract class vehicle{
    abstract void paint();
        
     
    abstract void dispaly();
       // System.out.println("vehicle is to be displayed");
       abstract void tyre();
     
}
class automobile{
    void delta(){
        System.out.println("automobileis called");
    }
}
class car extends vehicle{
     void paint(){
        System.out.println("the CAR is painted");
     }
     void dispaly(){
        System.out.println("CAR is to be displayed");
     }
      void tyre(){
        System.out.println("car tyre is displayed");
     }
     
}
class bike extends vehicle{
     void paint(){
        System.out.println("the bike is painted");
     }
     void dispaly(){
        System.out.println("Bike is to be displayed");
     }
     void tyre(){
        System.out.println("bike tyre is displayed");
     }
}
public class pretty{
  
    public static void main(String[] args) {
        vehicle c1=new bike();
        
        c1.tyre();
        
        
        
    }
}