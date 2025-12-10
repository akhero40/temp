#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class complex;

class cal{
    public:
    void sum(complex,complex);
        
    
    void sum1(complex,complex);
        
    
};


class complex{
    int a;
    int b;
    friend void cal :: sum(complex ,complex );
    friend void cal :: sum1(complex ,complex );
    public:
    void set(int a,int b)
    {
        this->a=a;
        this->b=b;
    }
    void print(){
        cout<<a<<" "<<"is good"<<" "<<"but"<<" "<<"not "<<b<<endl;
    }
   
};
void cal::sum(complex o1,complex o2)
{
    cout<<o1.a+o2.a<<endl;
}
void cal::sum1(complex o1,complex o2)
{
    cout<<o1.b+o2.b<<endl;
}


int main()
{
complex o1,o2;
o1.set(1,4);
o2.set(4,7);
cal k;
k.sum(o1,o2);
k.sum1(o1,o2);
   return 0;
}