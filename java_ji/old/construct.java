class child{
    static String sur="";
    String fullname=sur;
    String first;

    child(String fname)
    {
        first=fname;
        fullname=fname+sur;
        sur=fullname;

    }
    void printkr(){
        System.out.println(fullname);
    }

}
public class construct {
    public static void main(String[] args) {
        child a=new child("iyer ");
        a.printkr();
        child b=new child("venketesh ");
        b.printkr();
        child c=new child("gopalesh ");
        c.printkr();
    child d=new child("derrabassi ");
        d.printkr();
        
    }
}
