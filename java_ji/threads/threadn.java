class BankAcc{
    int bal;

    public BankAcc(int bal) {
        this.bal=bal;

    }
    //  //
    synchronized void withdraw(int amt){
        if(amt<bal)
        {
            System.out.println(Thread.currentThread().getName()+"req fr amt "+amt);
            bal=bal-amt;
                        System.out.println(Thread.currentThread().getName()+"remaining "+bal);


        }
        else
                    System.out.println("insuff");

    }
    
}

public class threadn{
public static void main(String[] args) {
    BankAcc b1=new BankAcc(5000);
    BankAcc b2=new BankAcc(15000);

    Thread t1=new Thread(()->b1.withdraw(4000),"thread 1");

    Thread t2=new Thread(()->b1.withdraw(4000),"thread 2");
        Thread t3=new Thread(()->b2.withdraw(4000),"thread 3");

    Thread t4=new Thread(()->b2.withdraw(4000),"thread 4");

    t1.start();
    // try {
    //     t1.join();
    // } catch (Exception e) {
    // }
    t2.start();
    t3.start();
    //   try {
    //     t3.join();
    // } catch (Exception e) {
    // }
    t4.start();
}
}
// //But ⚠️ threads on different objects don’t block each other.

// t1 and t2 both use b1 → they will be synchronized.

// t3 and t4 both use b2 → they will be synchronized with each other.

// But b1 and b2 are independent → t1/t2 don’t block t3/t4.//