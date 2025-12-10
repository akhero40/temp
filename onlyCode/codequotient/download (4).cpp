#include<iostream>
#include<cstdio>
#include<cmath>
#include<deque>
using namespace std;
int main()
{deque<int> fk;
fk.push_back(1);
fk.push_back(2);
fk.push_back(3);
fk.push_back(5);
for(int v:fk)
{
    cout<<v<<" ";
}
cout<<fk[2];


   return 0;
}