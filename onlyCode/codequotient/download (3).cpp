#include<iostream>
#include<cstdio>
#include<cmath>
#include<vector>
using namespace std;

int main()
{
    vector<int> v={1,2,3,4,5,6,7,8};
    v.erase(v.begin()+4,v.begin()+7);
    v.insert(v.begin()+4,100);
   
    for(int val:v)
{
    cout<<val<<" ";
    }
    cout<<endl;
    cout<<v.size()<<endl;
cout<<v.capacity()<<endl;
cout<<*(v.begin());
cout<<*(v.end());
    
   return 0;
}