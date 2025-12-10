import java.util.*;
class node{
    int val;
    node left;
    node right;
    public node(){

    }
    public node(int val){

this.val=val;
    }
}


public class treee{
    static void buildTree(String[] str){
        node root=new node(Integer.parseInt(str[0]));
        int i=1;
        int n=str.length;
        Queue<node> q=new LinkedList<>();
        q.add(root);
        while(i<n && !q.isEmpty()){
            node curr=q.poll();
            if(i<n && !str[i].equals("-1"))
{
    curr.left=new node(Integer.parseInt(str[i]));
    q.add(curr.left);

}
i++;
           if(i<n && !str[i].equals("-1"))
{
    curr.right=new node(Integer.parseInt(str[i]));
    q.add(curr.right);

}
i++;

        }
      
              // levelorder(root);
               lengthingg(root,4,5);


    
}
static void lengthingg(node root,int k, int l){
    Queue<node> q=new LinkedList<>();
q.add(root);
int f=0;
int count=0;
while(!q.isEmpty()){
    int n=q.size();
    for(int i=0;i<n;i++){
        node curr=q.poll();
        if(curr.val==k)
        f=1;
        if(curr.val==l)
        f=0;
        if(curr.left!=null){
            q.add(curr.left);
            
        }
        if(curr.right!=null){
            q.add(curr.right);
        }

       
    }

    if(f==1)
    count++;
     
}
System.out.println(count);

}

static void inorder(node root){
if(root==null)
return;
inorder(root.left);
System.out.print(root.val+" ");
inorder(root.right);

}

static void levelorder(node root){
Queue<node> q=new LinkedList<>();
q.add(root);
while(!q.isEmpty()){
    int n=q.size();
    for(int i=0;i<n;i++){
        node curr=q.poll();
        System.out.print(curr.val);
         if (i < n- 1) System.out.print(" ");
        if(curr.left!=null){
            q.add(curr.left);
            
        }
        if(curr.right!=null){
            q.add(curr.right);
        }

       
    }
      System.out.println();
}


}
    public static void main(String[] args) {
       Scanner sc=new Scanner(System.in);
       int n=sc.nextInt();
       String[] str=new String[n];
       for(int i=0;i<n;i++){
        str[i]=sc.next();
       }

       buildTree(str);

       

        
    }
}