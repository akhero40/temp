import java.util.*;
public class rev{
    public static void main(String[] args) {
        ArrayList<Integer> a=new ArrayList<>();
        int n;
        Scanner sc=new Scanner(System.in);
        n=sc.nextInt();
        for(int i=0;i<n;i++){
            a.add(sc.nextInt());
        }
       Stack<Integer> s=new Stack<>();
       
        for(int i=0;i<n;i++){
       s.add(a.get(i));
       }
       a.clear();
       for(int i=0;i<n;i++){
        a.add(s.pop());
       }
       for(int i=0;i<n;i++)
       System.out.print(a.get(i)+" ");
    }
}