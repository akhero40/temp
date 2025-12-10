import java.util.*;
public class missing{
    public static void main(String args[]){
        int n;
        Scanner sc=new Scanner(System.in);
        n=sc.nextInt();
        int arr[]=new int[n];
        for(int i=0;i<n;i++){
            arr[i]=sc.nextInt();
        }
        for(int i=0;i<n;i++){
            if(arr[i]>n+1){
                arr[i]=n+2;
            }
            if(arr[i]<=0)
            arr[i]=n+2;
        }
        for(int i=0;i<n;i++){
            if(arr[i]==n+2)
            continue;
            
            if(arr[i]>0){
            if(arr[arr[i]-1]>0){
                arr[arr[i]-1]=arr[arr[i]-1]*-1;
            }
            }
            if(arr[i]<0){
                arr[i]=arr[i]*(-1);
                 if(arr[arr[i]-1]>0){
                arr[arr[i]-1]=arr[arr[i]-1]*-1;
            }
            arr[i]=arr[i]*(-1);

            }
        }
        int k=0;
        for(int i=0;i<n;i++){
            if(arr[i]>0){
                k=i+1;
                break;
                
                
            }
        }
        System.out.println(k);

    }
}