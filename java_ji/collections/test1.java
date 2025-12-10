
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Set;

 public class test1{
    public static void main(String[] args) {
        ArrayList<Integer> arrayList=new ArrayList<>();
        arrayList.add(100);
        arrayList.add(200);
        arrayList.add(300);
        arrayList.add(400);
        arrayList.insertAt(56,0);

        arrayList.add(500);
        Set<Integer> s=new HashSet<>();
        s.add(100);
        s.add(100);
        s.add(200);
        s.add(200);
        if(arrayList.containsAll(s))
        System.out.println("ok");
        else
        System.out.println("fcuk");
    }
 }