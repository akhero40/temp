import java.util.*;
public class naittik2{
public static void main(String[] args) {
    //reverse a array list
    int n;
    Scanner sc=new Scanner(System.in);
    n=sc.nextInt();
    //input the arrayList
    ArrayList<Integer> a=new ArrayList<>();
    for(int i=0;i<n;i++){
        a.add(sc.nextInt());

    }
    //putting values in set
    Set<Integer> pretty=new HashSet<>();
    for(int i=0;i<n;i++){
        pretty.add(a.get(i));    
    }
   
   
    for(int i=0;i<n;i++){
        if(pretty.contains(a.get(i))){
           pretty.remove(a.get(i));
        }
        else
        a.remove(i);
    }
    System.out.println(a);



}
}