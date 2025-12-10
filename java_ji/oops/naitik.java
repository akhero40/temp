interface  vehicle{
    
      void display();
        
    
    void paint();

   
}
class car implements vehicle{
    int engine;
    int tyre;
    String type;
    car(int eng,int tyre,String typ){
        engine=eng;
        this.tyre=tyre;
        type=typ;
    }
   public void display(){
    
        
        System.out.println("Car has "+engine+" stroke engine and "+tyre+" tyres and type is "+type);
    }
   public void paint(){
    // super.paint();
        System.out.println("Car is painted");
    }
}
class bike implements  vehicle{
    int engine;
    int tyre;
    String type;
    bike(int eng,int tyre,String typ){
        engine=eng;
        this.tyre=tyre;
        type=typ;
    }
   public void display(){
        System.out.println("BIKE has "+engine+" stroke engine and "+tyre+" tyres and type is "+type);
    }
    public void paint(){
        System.out.println("bike is painted");
    }
}


public class naitik{
    static void vechling(vehicle g){
        g.paint();
    }
  public static void main(String[] args) {
   vehicle c1=new car(4,4,"brezza");
    vechling(c1);
    vehicle c2=new bike(2,2,"apache");
  //  vechling(c2);
    
      
  }
}