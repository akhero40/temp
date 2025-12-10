#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
//use of xor to get unique,if all other  umber given 2 times only.
int main()
{int n;
cin>>n;
int arr[n];
for(int i=0;i<n;i++){
    cin>>arr[i];
}
int ans=0;
for(int i=0;i<n;i++){
    ans=ans^arr[i];
}
cout<<ans;

   return 0;
}