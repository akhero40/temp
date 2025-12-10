import java.util.*;
public class frequency{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String str=sc.nextLine();
        LinkedHashMap<Character,Integer> mp=new LinkedHashMap<>();
        for(int i=0;i<str.length();i++){
            mp.put(str.charAt(i),mp.getOrDefault(str.charAt(i),0)+1);

        }
        for(Character ch:mp.keySet()){
            System.out.println(ch +" : "+mp.get(ch));
        }
    

    }}