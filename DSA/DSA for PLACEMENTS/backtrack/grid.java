public class grid{
    static int grid(int i,int j,int m,int n){
  if(i==m-1 && j==n-1){
    return 1;

  }
  if(i==m || j==n)
  return 0;


        int rightWays=grid(i,j+1,m,n);
        //here for every cell, we have two
        int downways=grid(i+1,j,m,n);
        return rightWays+downways;

    }
    static int fact(int n){
if(n==1)
return 1;
        return n*fact(n-1);
    }
    public static void main(String[] args) {
        int m=3;
        int n=3;
        System.out.println(grid(1,0,m,n));//this code has greater time complexity
        //but you can get total ways just as sending i, j as indexes of any staring point
        //fro where u want to calculate totak nuumber of possible ways.. O(2^m+n)
        m=2;
        n=2;
        int res=fact(m+n)/(fact(m)*fact(n));//this way works linerlyy.  O(n)
        System.out.println(res);
    }
}