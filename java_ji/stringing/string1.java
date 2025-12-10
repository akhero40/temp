
import java.util.StringTokenizer;

public class string1{
    public static void main(String args[]){
        String str="ANURAG isgreat    anda heao ";
      
    //    String[] ak=str.split("\\s");
    //    System.out.println(ak.length);
    //    for(int i=ak.length-1;i>=0;i--){
    //     System.out.print(ak[i]+" ");
    //    }
    String k="Prettyalovesaoneathingaonlyai.eamehh !!";
    StringTokenizer st=new StringTokenizer(k,"a");
    System.out.println(st.countTokens());
    while(st.hasMoreTokens()){
        System.out.print(st.nextToken()+" ");
    }


    }
}// String s="pret ";
     // StringBuilder s=new StringBuilder("Pretty ");
     
    //   s=s.append(str);
       //s.insert(0,'A');
    //    str=s.toString()+str;
       //System.out.println(str);