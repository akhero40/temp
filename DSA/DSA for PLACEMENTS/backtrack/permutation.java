public class permutation{
    static void permute(String s,char[] ans,int i,int n){
        if(i==n){
            System.out.println(new String(ans));
            return;
        }
        for(int j=0;j<s.length();j++){
            ans[i]=s.charAt(j);
            permute(s.substring(0,j)+s.substring(j+1,s.length()), ans, i+1, n);
            ans[i]='\0';

        }
    }
    public static void main(String[] args) {
        String s="abc";
        char []ans=new char[s.length()];
        permute(s,ans,0,s.length());
    }
}