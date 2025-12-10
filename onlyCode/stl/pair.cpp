#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
using namespace std;
int main(){
pair<int,pair<char,int>> s={1,{'h',7}};
cout<<s.second.first<<endl;
// pair<int,int> arr[]={{1,2},{5,6},{7,8}};
// cout<<arr[1].second;
pair<int,pair<int,int>> a[]={{1,{2,3}},{5,{7,6}}};
cout<<a[1].second.second;    
return 0;

}