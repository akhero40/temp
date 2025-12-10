public class sudoku{
    static boolean sudokuSolver(int[][] suduko,int r,int c){
  


if(c==9){
    r=r+1;
    c=0;
}
if(r==9)
  return true;
if(suduko[r][c]!=0)
return sudokuSolver(suduko, r, c+1);

        for(int d=1;d<=9;d++){
            if(issafe(suduko,r,c,d)){
               suduko[r][c]=d;
               if(sudokuSolver(suduko, r, c+1))
               return true;
               suduko[r][c]=0;
            }
        }
        return false;
    }

    static boolean issafe(int[][] sudoku,int r,int c,int d){
//column check
for(int i=0;i<9;i++){
    if(sudoku[r][i]==d)
    return false;
}
//row check
for(int i=0;i<9;i++){
    if(sudoku[i][c]==d)
    return false;
}

//grid-check
int sr=(r/3)*3;
int sc=(c/3)*3;
if(sr+3<=9 && sc+3<=9){
for(int i=sr;i<sr+3;i++){
    for(int j=sc;j<sc+3;j++){
        if(sudoku[i][j]==d)
        return false;
    }
}
}

        return true;
    }
    public static void main(String[] args) {
        int sudoku[][]={{0,0,8,0,0,0,0,0,0},
        {4,9,0,1,5,7,0,0,2},
        {0,0,3,0,0,4,1,9,0},
        {1,8,5,0,6,0,0,2,0},
        {0,0,0,0,2,0,0,6,0},
        {9,6,0,4,0,5,3,0,0},
        {0,3,0,0,7,2,0,0,4},
        {0,4,9,0,3,0,0,5,7},
        {8,2,7,0,0,9,0,1,3}
    };

    if(sudokuSolver(sudoku,0,0)){
    System.out.println("ok");
    for(int i=0;i<9;i++){
        for(int j=0;j<9;j++){
            System.out.print(sudoku[i][j]+" ");
        }
        System.out.println();
    }
    
    }
    else
    System.out.println("no");


}
}