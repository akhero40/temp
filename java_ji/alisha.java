
import java.util.LinkedList;
import java.util.Queue;

class node{
    int data;
    node left;
    node right;
    node(){
        data=0;
    
    public node(int data) {
        this.data = data;
    }
    
}

public class aayush{
    public static void main(String[] args) {
      int arr[]={1,2,3,4,5,6,7,8,9,10};
node root=new node(arr[0]);
      Queue<node> q=new LinkedList<>();
      q.add(root);
      int i=1;
      while(i<10){
        node temp=q.poll();
        temp.left=new node(arr[i]);
        q.add(temp.left);
        i++;
        if(i<10){
        temp.right=new node(arr[i]);
        q.add(temp.right);
        }
        i++;
      }
      q.clear();

      //levell order transerverse
      q.add(root);
      int level=1;
      while(!q.isEmpty()){
        int size=q.size();
       int min=Integer.MAX_VALUE;
        for(int j=0;j<size;j++){
            node temp=q.poll();
           if(min>temp.data)
           min=temp.data;
            if(temp.left!=null)
            q.add(temp.left);
            if(temp.right!=null)
            q.add(temp.right);
        }
        System.out.println(min);
       
       
       
        

      }


      


    
    }
}