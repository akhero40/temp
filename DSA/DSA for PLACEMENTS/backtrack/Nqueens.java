import java.util.ArrayList;
public class Nqueens{
    static ArrayList<ArrayList<Integer>> a=new ArrayList<>();
    static void nqueens(char [][]board,int row){
       if(row==board.length){
        // ArrayList<Integer> b=new ArrayList<>();
        // for(int i=0;i<board.length;i++){
        //     for(int j=0;j<board.length;j++){
        //         if(board[i][j]=='q')
        //         b.add(j);
        //     }
        // }
        // a.add(b);
        printBoard(board);
        return;
       }

        for(int i=0;i<board.length;i++){
            if(isSafe(board, row, i, board.length)){
            board[row][i]='q';
            nqueens(board, row+1);
            board[row][i]='x';
            }

        }
    }

    
       static boolean  isSafe(char board[][], int row, int col, int N) {
        // Check this column on upper rows
        for (int i = 0; i < row; i++)
            if (board[i][col] == 'q')
                return false;
        // Check upper-left diagonal
        for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--)
            if (board[i][j] == 'q')
                return false;
        // Check upper-right diagonal
        for (int i = row - 1, j = col + 1; i >= 0 && j < N; i--, j++)
            if (board[i][j] == 'q')
                return false;
        return true; // Safe
    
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
        int n=4;
        char [][]board=new char[n][n];
        for(int i=0;i<n;i++){
            for(int j=0;j<n;j++){
                board[i][j]='x';
            }
        }


        nqueens(board,0);
        System.out.println(a);


    }
}