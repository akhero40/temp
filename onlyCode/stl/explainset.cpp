#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
#include <set>
using namespace std;
int main(){
   set<int> s;
   //set stores uniquely and in sorting.
   s.insert(10);
   s.insert(8);
   s.insert(3);
   s.insert(6);//this will won't work, as sit stores uniquely.
//    set<int>::iterator it=s.end();
//    it--;
//    cout<<*it<<endl;
//    auto itt=s.find(6);//if found it return address or reference of 6 else r.end().
// cout<<*itt<<endl;
// auto ittt=s.find(7);//7 wasnt available so it pointed to s.end().
// ittt--;
// cout<<*ittt;
//s.erase(10);
auto it=s.begin();
it++;
auto it1=s.find(10);
s.erase(it,it1);

for(set<int>::iterator at=s.begin();at!=s.end();at++){
cout<<*at<<endl;
}
cout<<s.size();

}
//unordered_set is same but data stored is not in sorted form??//