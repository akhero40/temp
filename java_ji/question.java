interface FuelStation{
    double PETROL_PRICE=105.5;
    double DIESAL_PRICE=92.3;
    double CNG_PRICE=78.9;
    void fillFuel(String vehiclenum,double litre);
    double calc(double litres);
}

class PetrolVehicle implements FuelStation{
   
    double total;
   public void fillFuel(String vehnum,double litre){
    System.out.println("the vehicle is of "+vehnum+" type and it require "+litre+" fuel");

    }
   public double calc(double litre){
    total=PETROL_PRICE*litre;
    return total;

    }

}
class DiesalVehicle implements FuelStation{
   
    double total;
    public void fillFuel(String vehnum,double litre){
    System.out.println("the vehicle is of "+vehnum+" type and it require "+litre+" fuel");

    }
   public double calc(double litre){
    total=DIESAL_PRICE*litre;
    return total;

    }

}
class CNGVehicle implements FuelStation{
    
    double total;
    public void fillFuel(String vehnum,double li){
    System.out.println("the vehicle is of "+vehnum+" type and it require "+li+" fuel");

    }
   public double calc(double li){
    total=CNG_PRICE*li;
    return total;

    }

}
class billing{
    void generate(FuelStation v,String vehnum,double li){
        v.fillFuel(vehnum, li);
    System.out.println(v.calc(li));
    
    }
}
public class question{
    public static void main(String[] args) {
       // FuelStation v=new CNGVehicle();
       billing one=new billing();
       one.generate(new CNGVehicle(),"cng",5);
       one.generate(new DiesalVehicle(),"diesal",6);
       one.generate(new PetrolVehicle(),"petrol",7);
        
    }
}