import java.util.*;


public class recursionQ1{

    static void recur(ArrayList a,int[] arr,int key,int i){
        if(i==arr.length)
        return;
        if(arr[i]==key){
        a.add(i);
        }
        i++;
        recur(a,arr,key,i);

    } 
public static void main(String[] args) {
   
    Scanner sc=new Scanner(System.in);
    int arr[] = {3,2,4,5,6,2,7,3,3};
    int key = 3;

    int i=0;
ArrayList<Integer> a=new ArrayList<>();

    recur(a,arr,key,i);
    System.out.println(a);
}
}