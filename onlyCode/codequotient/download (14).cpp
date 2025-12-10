#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class base{
public:
int var_base;
virtual void display()
{
    cout<<"we got base "<<var_base<<endl;
}
~base(){
    
}
};
class derived:public base{
public:
int var_der;
 void display()
{
    cout<<"we got"<<var_der<<endl;
    cout<<"we got"<<var_base<<endl;
}

};
int main()
{
    base *base_point;
    base obj;
    derived obj2;
    base_point=&obj2;//here we use base pointer to point object of derived class,it wont throw any error,but due to late binding,the functions wont be called using the pointer,functions of baseclass will be called.

   // base_point->var_der=34; her,it will throw error;

   base_point->var_base=34;//"->" of accesing class methods,using pointer.
   base_point->display();//we got diplay of base class,as pointer is of base class.((but,if now u want to run derived class function using this,then make display()function of base should be made"virtual")).


   derived *derived_point;
   derived_point=&obj2;
   derived_point->var_der=45;
   derived_point->display();

   return 0;
}