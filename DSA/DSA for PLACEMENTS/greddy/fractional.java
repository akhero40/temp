
import java.util.Comparator;

public class fractional{
    public static void main(String args[]){
       
         
        double ratio[][]=new double[val.length][2];

        for(int i=0;i<val.length;i++){
            ratio[i][0]=i;
            ratio[i][1]=val[i]/(double)weight[i];
        }
        java.util.Arrays.sort(ratio,Comparator.comparingDouble(o->o[1]));
int finalval=0;
        for(int i=val.length-1;i>=0;i--){
            int idx=(int)ratio[i][0];
            if(W>=weight[idx]){
                finalval=finalval+val[idx];
                W=W-weight[idx];
            }
            else{
                finalval=finalval+((int)ratio[i][1])*W;
                W=0;
                break;
            }
        }
        System.out.println(finalval);

         
    }
}