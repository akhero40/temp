#include<iostream>
#include<cstdio>
#include<cmath>
#include<vector>
using namespace std;
int main()
{
    vector<int> v={1,2,3,4,5,6,7,8};
   
    
    for(auto an=v.rbegin();an!=v.rend();an++)
    {
        cout<<*(an)<<" ";
    }
   return 0;
}