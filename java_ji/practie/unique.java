import java.util.*;
public class unique{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String srt=sc.nextLine();
        LinkedHashSet<Character> hs=new LinkedHashSet<>();
        for(int i=0;i<srt.length();i++){
            char ch=srt.charAt(i);
            hs.add(ch);

        }
     boolean isUnique=true;
       for(int i=0;i<srt.length();i++){
        char c=srt.charAt(i);
        if(hs.contains(c)){
            hs.remove(c);
        }
        else{
        
        isUnique=false;
        break;
        }

       }
      
        System.out.println(isUnique);
        

    }}