
import java.util.*;

public class anagram{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String str1=sc.nextLine();
        String str2=sc.nextLine();
    HashMap<Character,Integer> mp1=new HashMap<>();
    for(int i=0;i<str1.length();i++){
        mp1.put(str1.charAt(i),mp1.getOrDefault(str1.charAt(i),0)+1);
    }
     HashMap<Character,Integer> mp2=new HashMap<>();
    for(int i=0;i<str2.length();i++){
        mp2.put(str2.charAt(i),mp2.getOrDefault(str2.charAt(i),0)+1);
    }
boolean isanagra=true;

    for(Character ch:mp1.keySet()){
        if(!(mp1.get(ch).equals(mp2.get(ch)))){
            isanagra=false;

        }

    }
    System.out.println(isanagra);
    }
} 