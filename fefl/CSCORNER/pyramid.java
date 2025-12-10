class pyramid{
    public static void main(String args[]){
       int n=6;
       int u=n;//u and l sets upper and lower value, it marks the range from where till where the printing should take place.
       int l=n;
       for(int i=1;i<=n;i++){
        for(int j=1;j<=2*n-1;j++){
            if(j>=l && j<=u){
                System.out.print("# ");}
            else
            System.out.print("  ");

                

            }
            u++;
            l--;
            System.out.print("\n");

        }
        u=u-2;//incresed and decrease by 2 bcz athe end of the previous loop, 1 extra value is added and decreased from it
        l=l+2;
         for(int i=1;i<=n;i++){
        for(int j=1;j<=2*n-1;j++){
            if(j>=l && j<=u){
                System.out.print("* ");}
            else
            System.out.print("  ");

                

            }
            u--;
            l++;
            System.out.print("\n");

        }
       }

    }
