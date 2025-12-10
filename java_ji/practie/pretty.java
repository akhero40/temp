import java.util.Scanner;
public class pretty{
    import java.util.*;

    public static void main(String []args) {
        Scanner sc=new Scanner(System.in);
        String str1=sc.nextLine();

        String str2=sc.nextLine();
        HashMap<Character, Integer> mp1=new HashMap<>();
        for(int i=0;i<str1.length();i++){
            char ch=str1.charAt(i);
            mp1.put(ch, mp1.getOrDefault(ch,0)+1);
        }
         HashMap<Character, Integer> mp2=new HashMap<>();
        for(int i=0;i<str2.length();i++){
            char ch=str2.charAt(i);
            mp2.put(ch, mp2.getOrDefault(ch,0)+1);
        }


}

    }
