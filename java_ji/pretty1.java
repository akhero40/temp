class person{
    String name;
    int id;
    person(){
        this.name="x";
        this.id=0;
    }
    person(String n,int id){
        name=n;
        this.id=id;
    }
}
class author extends person{
static int count=0;
    author() {
        super();
        count++;
    }
    author(String n, int i){
        super(n,i);
        count++;
    }
    public String toString(){
        return name+" "+id;
    }
    
}



public class pretty1{
    public static void main(String []args){
        author a1=new author();
         author a2=new author("preeti",1490);
        System.out.println(a1.toString());
        a1.count=10;
        System.out.println(a2.count);

    }
}