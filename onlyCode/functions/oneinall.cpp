#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
using namespace std;
int main(){
   int a=1122;
   //cout<<__builtin_popcount(a);//number of setbits// use __builtin_popcountll() if number is long
   int arr[10]={5,1,2,7,4,9,11,7,12,6};
   cout<<*max_element(arr,arr+10);
   sort(arr,arr+10);
   //remember last value is not taken into considerations
//    cout<<arr[0];
string s="123";
cout<<s<<endl;
while(next_permutation(s.begin(),s.end())){
    cout<<s<<endl;//it print till it reaches max value like 321, but if its started from 321 only, it would have printed none, so always present the string in sorted format.
}



   return 0;

}