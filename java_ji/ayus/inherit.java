interface employee{
  
   
    void display();
  
   
   void suspend();

   
    void promoted();
    
   

}
class manager implements employee{
    private String name;
    manager(String n){
      
        name=n;
    }
   public void display(){
       
    System.out.println("hello, i am a manager "+ name);
   }
   public  void suspend(){
    System.out.println("manager, yOU ARE SUSPENDED");
   }
   @Override
 public  void promoted(){
     System.out.println("you are promoted");
   }
}
class engineer implements employee {
    private String name;
     engineer(String n){
        
        name=n;
    }
    public void display(){
       
    System.out.println("hello, i am a engineer "+ name);
   }
    public void suspend(){
    System.out.println("engineer, YOU ARE SUSPENDED");
   }
  public void promoted(){
    System.out.println("you are promoted");
   }
}

public class inherit{
    public static void main(String[] args) {
      employee e1=new engineer("jayesh");
      e1.display();
      e1.suspend();
      e1.promoted();
    }
}