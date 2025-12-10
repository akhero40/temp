import java.util.*;
public class array{
    public static void main (String args[]){
        int n=5;
    int[] arr=new int[n];
    Scanner ak=new Scanner (System.in);
    for(int i=0;i<5;i++){
arr[i]=ak.nextInt();

    }
    int pro=1;
    for(int i=0;i<n;i++){
        if(arr[i]!=0){
            pro=pro*arr[i];
        }

    }
    for(int i=0;i<n;i++){
        if(arr[i]!=0){
            arr[i]=pro/arr[i];
        }
    }
        
for(int i=0;i<n;i++){
        System.out.println(arr[i]);
    }
    }
    
}