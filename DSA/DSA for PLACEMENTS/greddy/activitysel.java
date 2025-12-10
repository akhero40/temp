
import java.util.ArrayList;
import java.util.Comparator;

 public class activitysel{
    public static void main(String[] args) {
        
int strt[]={0,1,3,5,6,8};
int end[]={6,2,4,7,9,9};

int[][] activities=new int[strt.length][3];
for(int i=0;i<strt.length;i++){
    activities[i][0]=i;
    activities[i][1]=strt[i];
    activities[i][2]=end[i];

}
java.util.Arrays.sort(activities,Comparator.comparingDouble(o -> o[2]));


        int maxAct=1;

        ArrayList<Integer> a=new ArrayList<>();
        a.add(activities[0][0]);
        int lastend=activities[0][2];
        for(int i=1;i<end.length;i++){
            if(activities[i][1]>lastend){
                maxAct++;
                a.add(activities[i][0]);
                lastend=activities[i][2];
            }
        }
        System.out.println(a);


    }
 }