
import java.util.HashMap;
import java.util.Scanner;

public class generi{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String a=sc.nextLine();
        HashMap<Character,Integer> m=new HashMap<>();
        for (int i = 0; i < a.length(); i++) {
            m.put(a.charAt(i),m.getOrDefault(a.charAt(i),0)+1);
        }
for (int i = 0; i < a.length(); i++){
    if(m.get(a.charAt(i))==1){
    System.out.println(i);
    break;
    }
    
}

    }
}