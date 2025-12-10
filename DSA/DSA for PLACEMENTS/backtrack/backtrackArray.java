import java.util.*;
public class backtrackArray{
    static void kroBacktrack(int[] arr,int n,int i){
        if(i==n){
            printArray(arr);
            return;
        }
        arr[i]=i+1;
        kroBacktrack(arr, n, i+1);
        arr[i]=arr[i]+10;
    }
    static void printArray(int[] arr){
        for(int i=0;i<arr.length;i++){
            System.out.println(arr[i]);
        }
    }
    public static void main(String args[]){
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        int[] arr=new int[n];
        kroBacktrack(arr,n,0);
       // printArray(arr);

    }
}