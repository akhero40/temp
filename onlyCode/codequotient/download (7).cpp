#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class abc{
    int a;
    int b;
    public:
    void show()
    {
        cout<<a+b<<endl;
    }
    friend void doubl(abc);
};
void doubl(abc a1)
{
    cout<<2*a1.a+2*a1.b;
}
int main()
{
    abc k;
    k.show();
    doubl(k);
   return 0;
}