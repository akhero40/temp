public class string2{
    public static void main(String[] args) {
        String s="Chinese is my mother     tougue";
    //     long begin=System.nanoTime();
    //    // s=s+'a';
    //    StringBuffer str=new StringBuffer(s);
    //    str.reverse();
    //     long end=System.nanoTime();
    //     System.out.println(end-begin);
    //    // System.out.println(str.toString());
    //     System.out.println(str);
        String[] words=s.split("\\s");
        System.out.println(words.length);
        StringBuilder tr=new StringBuilder();
        for(int i=0;i<9;i++){
            tr.append(words[i]+" ");

        }
        System.out.println(tr);
        
            }
            
}

