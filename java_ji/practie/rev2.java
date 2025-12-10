import java.util.*;
public class rev2{
    public static void main(String[] args) {
        ArrayList<Integer> a=new ArrayList<>();
        int n;
        Scanner sc=new Scanner(System.in);
        n=sc.nextInt();
        for(int i=0;i<n;i++){
            a.add(sc.nextInt());
        }
     ArrayList<Integer> a1=new ArrayList<>(a);
       
      
       a.clear();
       int k=n-1;
       for(int i=0;i<n;i++){
        a.add(a1.get(k--));
       }
       for(int i=0;i<n;i++)
       System.out.print(a.get(i)+" ");
    }
}