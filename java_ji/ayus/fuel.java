interface FuelStation{
    double PETROL_PRICE = 105.5; 
double DIESEL_PRICE = 92.3; 
double CNG_PRICE = 78.9;
void fillFuel(String vehicleNumber, double litres); 
double calcBill(double litres); 
}
class PetrolVehicle implements FuelStation{
    public void fillFuel(String veh, double li){
        System.out.println("The fuel type is PETROL and quntity is "+li+" to the vehicle "+veh);

    }
    public double calcBill(double li){
        double amt=PETROL_PRICE*li;
        return amt;
    }

}
class DiesalVehicle implements FuelStation{
    public void fillFuel(String veh, double li){
        System.out.println("The fuel type is DIESAL and quntity is "+li+" to the vehicle "+veh);

    }
    public double calcBill(double li){
        double amt=DIESEL_PRICE*li;
        return amt;
    }

}
class CNGVehicle implements FuelStation{
    public void fillFuel(String veh, double li){
        System.out.println("The fuel type is CNG and quntity is "+li+" to the vehicle "+veh);

    }
    public double calcBill(double li){
        double amt=CNG_PRICE*li;
        return (amt*100.00)/100.00;
    }

}
class BillingCounter{
void generate(FuelStation veh,String vehnum,double li){
    veh.fillFuel(vehnum, li);
    System.out.println(veh.calcBill(li));

}
}
public class fuel{
    public static void main(String[] args) {
      
        BillingCounter b=new BillingCounter();
        b.generate(new PetrolVehicle(),"jh05hk7656",12);
        b.generate(new DiesalVehicle(),"jh05hk7656",12);
        b.generate(new CNGVehicle(),"jh05hk7656",12);
    }
}