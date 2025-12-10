interface vehicle{
    void paint();
        
     
     void dispaly();
      
       void tyre();
     
}
 interface automobile{
    void printauto();
   
}
class car implements  vehicle,automobile{
    public void paint(){
        System.out.println("the CAR is painted");
     }
    public void dispaly(){
        System.out.println("CAR is to be displayed");
     }
     public void tyre(){
        System.out.println("car tyre is displayed");
     }
     public void printauto(){
        System.out.println("automobile car is called");
     }
     
}
class bike implements  vehicle{
   public  void paint(){
        System.out.println("the bike is painted");
     }
    public void dispaly(){
        System.out.println("Bike is to be displayed");
     }
   public  void tyre(){
        System.out.println("bike tyre is displayed");
     }
}
public class preety{
  
    public static void main(String[] args) {
        car c1=new car();
        
        c1.paint();
        c1.printauto();
        
        
        
    }
}