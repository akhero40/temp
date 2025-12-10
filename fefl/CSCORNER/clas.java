class clas{
    public static void main(String[] args) {
        int n=5;
        int k=1;
        int l=1;
        for (int i = 1; i <= n; i++) 
        {
            for(int j=1;j<=i;j++){
                 
                System.out.print(k+" ");
                if(k==1){
                k=0;}
                else{
                k=1;}
               
            }
            l++;
            if(l%2==0)
            k=0;
            else
            k=1;

            
                System.out.print("\n");
        }
            
        }
    }
