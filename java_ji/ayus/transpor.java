interface transport{
     double BUS_BASE_FARE = 50;
    double BUS_PER_KM = 1.5;
    double TRAIN_BASE_FARE = 100;
    double TRAIN_PER_KM = 1.0;
    double FLIGHT_BASE_FARE = 500;
    double FLIGHT_PER_KM = 5.0;
    void bookTicket(String src,String dst);
    double calcFare(int dist);
}
class Bus implements transport{
    public void bookTicket(String s,String d){
     System.out.println("the source station is "+s+" and and destination is"+d);
    }
    public double calcFare(int d){
        double amt=50;
        amt=amt+d*BUS_PER_KM;
        return amt;
    }
}
class train implements transport{
    public void bookTicket(String s,String d){
     System.out.println("train: the source station is "+s+" and and destination is"+d);
    }
    public double calcFare(int d){
        double amt=TRAIN_BASE_FARE;
        amt=amt+d*TRAIN_PER_KM;
        return amt;
    }
}
class flight implements transport{
    public void bookTicket(String s,String d){
     System.out.println("flight: the source station is "+s+" and and destination is"+d);
    }
    public double calcFare(int d){
        double amt=FLIGHT_BASE_FARE;
        amt=amt+d*FLIGHT_PER_KM;
        return amt;
    }
}
class BookingPortal{
    void openPortal(transport t,String src,String des,int d){
t.bookTicket(src, des);
System.out.println(t.calcFare(d));
    }
}

public class transpor{
    public static void main(String[] args) {
        transport c=new train();
        BookingPortal p=new BookingPortal();
        p.openPortal(c,"patna","delhi",1000);
        
    }
}