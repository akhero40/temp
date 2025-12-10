interface vehicle{
    void print();
}
interface automobile{
    void display();
}
class car implements vehicle,automobile{
    void print(){
        System.out.println("alto");
    }
   public void display(){
        System.out.println("automobile interafce called");
    }
}

public class interfac {
    public static void main(String[] args) {
        
    }
}
