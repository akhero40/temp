class eating implements Runnable{
    public void run(){
        for(int i=0;i<100;i++)
        System.out.println(Thread.currentThread().getName()+" says,i m eating");
    }
}
class laughing implements Runnable{
    public void run(){
        for(int i=0;i<100;i++)
        System.out.println(Thread.currentThread().getName()+" i m laughing");
    }
}
public class byruunable{
    public static void main(String args[]){
        eating e1=new eating();
        Thread t1=new Thread(e1,"delta 1");
        t1.start();
    
       
        Runnable e2=new eating();
        Thread t2=new Thread(e2,"delta 2");
        t2.start();

    }
}