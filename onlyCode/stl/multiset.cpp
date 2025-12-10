#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
#include<set>
using namespace std;
int main(){
   multiset<int>s;//can holds same value
   s.insert(1);
   s.insert(1);
   s.insert(1);
   s.insert(1);
   cout<<s.size()<<endl;
   //s.erase(1);//erases all 1;
   //cout<<s.size();
   s.erase(s.find(1), next(s.find(1) , 2));
   cout<<s.size();
   
return 0;

}