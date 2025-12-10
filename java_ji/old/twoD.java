import java.util.*;
public class twoD{
    public static void main(String args[]){
        int arr1[][]=new int[2][2];
        Scanner sc=new Scanner(System.in);
        for(int i=0;i<2;i++){
            for(int j=0;j<2;j++){
                arr1[i][j]=sc.nextInt();
            }
        }
        int arr2[][]=new int[2][2];
         for(int i=0;i<2;i++){
            for(int j=0;j<2;j++){
                arr2[i][j]=sc.nextInt();
            }
        }
        int arr3[][]=new int[2][2];
        int k=1;
         for(int i=0;i<2;i++){
            
            int l=1;
            for(int j=0;j<2;j++){
                
                arr3[i][j]=arr1[i][j]+arr2[k][l--];
            }
            k--;
        }
         for(int i=0;i<2;i++){
            for(int j=0;j<2;j++){
                System.out.print(arr3[i][j]+" ");
            }
            System.out.println("");
            
        }



    }
}