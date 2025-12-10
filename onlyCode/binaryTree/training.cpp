#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
#include<queue>
using namespace std;
class Node{
    public:
    int data;
    Node* left;
    Node* right;
    Node(int x){
        data=x;
        left=right=nullptr;

    }
};
void printLevelOrder(Node* root) {
    if (!root) return;

    queue<Node*> q;
    q.push(root);
    q.push(nullptr);
    int k=1;
    while (!q.empty()) {
         Node* temp = q.front();
        q.pop();
        if(temp==nullptr){
            if(k%2!=0)
            cout<<endl;
            k++;
            if(!q.empty())
            q.push(nullptr);
            continue;
           
        }
        if(k%2!=0)
        cout << temp->data << " ";
        

        if (temp->left) q.push(temp->left);
        if (temp->right) q.push(temp->right);
    
        
           
        
    }
    cout << endl;
}

int main(){
   int arr[10]={1,2,3,4,5,66,7,8,9,10};
   Node* root=new Node(arr[0]);
   int i=1;
   queue<Node*> q;
   q.push(root);
   while(!q.empty()){
    Node *temp=q.front();
    q.pop();
    if(i<10){
        temp->left=new Node(arr[i]);
        q.push(temp->left);
        i++;

    }
    if(i<10){
        temp->right=new Node(arr[i]);
        q.push(temp->right);
        i++;
    }
   }
   printLevelOrder(root);

return 0;

}