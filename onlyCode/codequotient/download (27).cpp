#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
#include<stack>
int main()
{
    stack<int> s;
    char k='5';
    cout<<k<<endl;
s.push(10);
s.push(20);
s.push(30);
s.push(40);
s.push(k-48);
cout<<s.size()<<endl;
int sum=0;
int n=s.size();
for(int i=1;i<=n;i++){
    sum=sum+s.top();
    s.pop();
}
cout<<sum;
   return 0;
}