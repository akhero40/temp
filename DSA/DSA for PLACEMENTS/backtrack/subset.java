import java.util.*;


public class subset{

    static void Subsetting(String s,char[] str,int n,int i){
        if(i==n){
            System.out.println(new String(str));
            return;
        }
        str[i]=s.charAt(i);
        Subsetting(s, str, n, i+1);
        str[i]=' ';//i have given those gaps
        //so that u can see that how work flow is actaully being driven.
        Subsetting(s, str, n, i+1);

    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String s=sc.nextLine();
        char[] str=new char[s.length()];
        Subsetting(s,str,s.length(),0);
    }
}