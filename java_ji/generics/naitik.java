
import java.util.HashMap;
import java.util.Vector;

public class naitik{
    public static void main(String []args){
        Vector<String> v=new Vector<>();
       // v.add("naitik");
        v.add("naitik");
        v.add("naitik");
        v.add("naitik");
        v.add("ayush");
                v.add("ayush");
        v.add("ayush");
        v.add("ayush");

        HashMap<String,Integer> map=new HashMap<>();
        for(int i=0;i<v.size();i++)
{
    if(map.containsKey(v.get(i)))
    map.put(v.get(i),map.get(v.get(i))+1);
    else
        map.put(v.get(i),1);
}
map.forEach((k,val)->{
    if(val.equals(3))
    System.out.println(k+" is the winner");
});

    }
}