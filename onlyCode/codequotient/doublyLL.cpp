

#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class Node{
    public:
    int data;
    Node* prev;
    Node* next;
    Node(int d){
this->data=d;
    this->prev=NULL;
    this->next=NULL;
    }

};
void print(Node* head){
    Node* temp=head;
    while(temp!=NULL){
        cout<<temp->data<<" ";
        temp=temp->next;
    }
    cout<<endl;
} 
void insertHead(Node* &head,int d){
    //if head is null,ie if i m adding the first element in the list.
    if(head==NULL){
        Node* n1=new Node(d);
        head=n1;
    }
    Node* n1=new Node(d);
   n1->next=head;
   head->prev=n1;
   head=n1;
}
void insertTail(Node* &head,int d){
    Node* temp=head;
    while(temp->next!=NULL){
        temp=temp->next;
    }
    Node* n1=new Node(d);
    temp->next=n1;
    n1->prev=temp;
}
void insert(Node* &head,int p,int d){
    if(p==1){
        insertHead(head,d);

    }
    Node* temp=head;
    int k=0;
    for(int i=1;i<p;i++){
        temp=temp->next;
    }
    Node* n1=new Node(d);
    temp->prev->next=n1;
    n1->prev=temp->prev;
    n1->next=temp;
    temp->prev=n1;
    
}

void del(Node* &head,int p){
    Node* temp=head;
      
      for(int i=1;i<p;i++){
        temp=temp->next;
    }
    temp->prev->next=temp->next;
    temp->next->prev=temp->prev;
    delete(temp);
    

}
int main()
{
Node* n=new Node(10);
Node* head=n;

insertHead(head,11);
 
   insertTail(head,12);
  
   insert(head,3,15);
    print(head);
    del(head,3);
    print(head);
   return 0;
}