#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class node{
    public:
    int data;
    node* next;
    node(int val){
        data=val;
        next=NULL;
    }
};
void traverse(node* head){
    node* temp=head;
    while(temp!=NULL){
        cout<<temp->data<<" ";
        temp=temp->next;
    }
}
void insertAtHead(node* &head,int val){
node* n=new node(val);
n->next=head;
head=n;

}
void insertAtTail(node* &head,int val){
    node* n=new node(val);
    node* temp=head;
    while(temp->next!=NULL){
        temp=temp->next;

    }
    temp->next=n;
}
void inserAtMiddle(node* &head,int val,int pos){
    if(pos==1){
        insertAtHead(head,val);
        return;
    }
    node* temp=head;
    int c=1;
    while(c<pos-1){
temp=temp->next;
c++;
    }
    node* newnode=new node(val);
    newnode->next=temp->next;
    temp->next=newnode;
}
void deleteHead(node* &head){
    node* temp=head;
    head=head->next;
    free(temp);
}
void deleteTail(node* head){
    if(head->next==NULL){
        deleteHead(head);//if only one node is present.
    }
    node* temp=head;
    while(temp->next->next!=NULL){
        temp=temp->next;

    }
    node* temp1=temp->next;
    temp->next=NULL;
    free(temp1);
}
void deleteMid(node* head,int pos){
    node* temp=head;
    int c=0;
    while(c<pos-1){
        temp=temp->next;
        c++;
    }
    node* temp1=temp->next;
    temp->next=temp1->next;
    free(temp1);

}

int main()
{
    node* n1=new node(1);
    node* n2=new node(2);
    n1->next=n2;
    node* head=n1;
    
    insertAtHead(head,7);
    
    insertAtTail(head,8);
    inserAtMiddle(head,9,2);
    traverse(head);
    //deleteHead(head);
    cout<<endl;
   // deleteTail(head);
   // traverse(head);
   deleteMid(head,3);
   traverse(head);
   return 0;
}