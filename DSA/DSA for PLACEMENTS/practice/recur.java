public class recur{

    static void printi(int n){
        if(n==1)
        {
            System.out.println(n);
            return;
        }
         System.out.println(n);
        printi(n-1);
       


    }

    static int fact(int n){
        if(n==0)
        return 1;
         return n*fact(n-1);
    }
    static int sumi(int n){
        if(n==1) 
        return 1;

        return n+sumi(n-1);

    }
    static int fib(int n){
        if(n==0)
        return 0;
        if(n==1)
        return 1;
        return fib(n-1)+fib(n-2);
    }
    static int i=0;
    static boolean sorted(int[] arr,int n,int i){

        if(i==n-2){
            if(arr[i]<arr[i+1])
            return true;
            else
            return false;
        }
        
        boolean sorting=(arr[i]<arr[i+1] && sorted(arr,n,i+1));
        return sorting;



    }
    public static int firstmen(int[] arr,int n,int i,int key){
        if(i==n-1)
        return 0;
        if(arr[i]==key)
        return i;
        return firstmen(arr, n, i+1, key);

    }
     public static int lastmen(int[] arr,int n,int i,int key){
   if(i==n )
        return -1;
       
      
       int d=lastmen(arr, n, i+1, key);


      if(d==-1 && arr[i]==key)
        return i;
    
        return d;
       
        

    }
    static int powering(int i,int p){
     
        //  if(p==1)
        // return i;
        // return i*powering(i,p-1);

        //optimized
        if(p==0)
        return 1;
        if(p%2==0)
        return powering(i, p/2)*powering(i, p/2);
        else 
        return i*powering(i, p/2)*powering(i, p/2);

    }
    public static void main(String[] args){
       // printi(10);
        // System.out.println(fact(6));
        // System.out.println(sumi(5));
        // System.out.println(fib(4));
        int arr[]={5,2,3,5,6,9,5};
           //     System.out.println(firstmen(arr,arr.length,i,9));
                // System.out.println(lastmen(arr,arr.length,0,5));
                int num=2;
                int pow=10;
                                System.out.println(powering(num,pow));

                




    }
}