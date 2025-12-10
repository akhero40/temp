public class nQueenRevise{
    public static void nqueens(char[][] board, int row){
if(row==board.length){
printBoard(board);
return;
}

for(int i=0;i<board.length;i++){
    board[row][i]='q';
    nqueens(board, row+1);
    board[row][i]='x';
}


    }

      static void printBoard(char[][] board){
System.out.println("---chess---");

for(int i=0;i<board.length;i++){
    for(int j=0;j<board.length;j++){
   System.out.print(board[i][j]+" ");
    }
    System.out.println();
}
    }
    public static void main(String[] args) {
         int n=3;
        char [][]board=new char[n][n];
        for(int i=0;i<n;i++){
            for(int j=0;j<n;j++){
                board[i][j]='x';
            }
        }
          nqueens(board,0);
    }

}