#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class Node{
    public:
    int data;
    Node* next;
    Node(int g){
        data=g;
        next=NULL;
    }
};
class mystack
{
    Node* head;
    
    public:
     int size;
    mystack(){
        head=NULL;

        size=0;
    }
    void push(int g){
Node* n1=new Node(g);
n1->data=g;
n1->next=head;
head=n1;
size++;
cout<<g<<" pushed"<<endl;
    }
   void pop(){
        if(head==NULL){
            cout<<"empyy";
            return;
        }
        Node* temp=head;
        head=temp->next;
        temp->next=NULL;
        delete temp;
        cout<<"popped";
        size--;
    }
    int top(){
       if(head==NULL){
           return -1;
       }
cout<<"top ele is "<<head->data<<endl;
return head->data;
    }
    int sizee(){
        return size;


    }

};
int main()
{mystack s1;
s1.push(2);
s1.push(5);
s1.push(6);
s1.push(8);
s1.pop();
cout<<endl<<s1.size;
   return 0;
}