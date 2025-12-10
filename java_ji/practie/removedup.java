import java.util.*;
public class removedup{
    public static void main(String[] args) {
        ArrayList<Integer> a=new ArrayList<>();
        int n;
        Scanner sc=new Scanner(System.in);
        n=sc.nextInt();
        for(int i=0;i<n;i++){
            a.add(sc.nextInt());
        }
        LinkedHashSet<Integer> hs=new LinkedHashSet<>(a);
        a.clear();
        a.addAll(hs);
        for(int i=0;i<a.size();i++)
       System.out.print(a.get(i)+" ");
    }
    }
