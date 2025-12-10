import java.util.*;
public class reverse{
    public static void main(String args[]){
        int n;
        Scanner sc=new Scanner(System.in);
        n=sc.nextInt();
        int arr[]=new int[n];
        int arr1[]=new int[n];
        int j=n-1;
        for(int i=0;i<n;i++){
            arr[i]=sc.nextInt();
            arr1[j--]=arr[i];
        }
       
            for(int i:arr1){
            System.out.println(i);
        }

    }
}5