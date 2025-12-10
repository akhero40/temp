import java.util.*;
public class binary_to_decimal{
    public static void main(String args[]){
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        int count=0;
        while(n!=0){
            if((n&(n-1))==1)
            {
            count=count+1;
            }
            n=n>>1;
        }
        System.out.println(count);

    }
}