class myThread1 extends Thread{
public void run(){
    while(true)//here we overide the run funcion and on running the sart function in thread class also we can run this funt or we say method.
System.out.println("thread 1 is running");
}
}
class myThread2 extends Thread{
    i
public void run(){
    while(true)
System.out.println("thread 2 is running"); 
}
}

public class threadByExtendingclass{
    public static void main(String[] args) {
        myThread1 m=new myThread1();
        myThread2 n=new myThread2(); 
        m2=m2.join();
        
        
m.start();       





n.start();
//run()//	Just calls the method like any normal function	❌ No, runs in new thread	✅ Yes — it blocks until finished
//start()	//Creates a new thread and then calls run() internally	✅ Yes	❌ No — runs concurrently

        
    }
}