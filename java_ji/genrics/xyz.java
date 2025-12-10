class myGneric<T1,T2,T3>{
    T1 t1;
    T2 t2;
    T3 t3;

    public myGneric(T1 t1,T2 t2, T3 t3) {
        this.t1=t1;
        this.t2=t2;
        this.t3=t3;
    }

    public T1 getT1() {
        return t1;
    }

    public T2 getT2() {
        return t2;
    }

    public T3 getT3() {
        return t3;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        sb.append("myGneric{");
        sb.append("t1=").append(t1);
        sb.append(", t2=").append(t2);
        sb.append(", t3=").append(t3);
        sb.append('}');
        return sb.toString();
    }


    

}

public class xyz{
    public static void main(String[] args) {
    //     ArrayList<Integer> arrayList=new ArrayList();
    //   // arrayList.add("string");
    //     arrayList.add(45);
    //     arrayList.add(56);
    //     int a=arrayList.get(1);
    //     System.out.println(a);
    myGneric<Integer,Character,String> m1=new myGneric(87,'a',"anyrah");
    System.out.println(m1.toString());

    }
}






















