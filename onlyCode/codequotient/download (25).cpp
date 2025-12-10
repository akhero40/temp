#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class node{
    public:
    int data;
    node* next;

    node(int data){
        this->data=data;
        this->next=NULL;
    }
  
};
void insert(node* &tail,int e,int d){
    if(tail==NULL){
        node* n=new node(d);
        tail=n;
        n->next=n;
    }
    else{
        node* curr=tail;
        while(curr->data!=e){
            curr=curr->next; 
        }//when curr is representing elemeggg wala node.
        node* temp=new node(d);
        temp->next=curr->next;
        curr->next=temp;
    }
}
void print(node* tail){

    node* temp=tail;
    do{
        cout<<tail->data<<" ";
        tail=tail->next;
    }while(tail!=temp);
    cout<<endl;
}
void deleteit(node* &tail,int v){
    if(tail==NULL){
        cout<<"empty";
    }
    else{
        node* prev=tail;
        node* curr=prev->next;
      
        while(curr->data!=v){
            prev=curr;
            curr=curr->next;
        }
          //if 1 element;
        if(prev==curr){
            tail=NULL;
            
        }
        if(curr==tail){
            tail=prev;
        }
        prev->next=curr->next;
        curr->next=NULL;
        delete curr;

    }
}
int main()
{
node* tail=NULL;
insert(tail,5,3);
insert(tail,3,8);
insert(tail,8,4);
insert(tail,4,6);
print(tail);
deleteit(tail,3);
print(tail);
   return 0;
}