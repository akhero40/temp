#include <bits/stdc++.h>
#include <iostream>
#include <vector>
#include <list>
using namespace std;
int main(){

vector<pair<int,int>> vec;
vec.push_back({1,2});//push_back is slower as we give {} to denote
vec.emplace_back(1,2);//no need to give{}
vector<int>v(5,100);//{100,100,100,100,100};
v.push_back(45);
vector<int> v1(v);//{100,100,100,100,100},another vector but  copy.
vector<int> v2(5);//{0,0,0,0,0}
// vector<int>::iterator itt=v.begin();//here the v.begin or itt hols the memory address of first vector data.//yhis is a iterator, which points to memory reference of the data.
// cout<<*itt;
// itt=itt+5;
// cout<<*itt;
// cout<<*v.rbegin();

v.erase(v.begin()+1,v.begin()+3);//1st one will the start value which is to be deleted ,last should hold the value till deleted, but that value which is pointed will not be deleted.
cout<<v.size();
list<int> li(3,40);
li.push_back(35);
li.push_front(12);//here we can use push_front too
//t<<li.front();
vector<int> anu;
anu.push_back(1);
anu.push_back(2);
anu.push_back(3);
anu.push_back(4);
anu.push_back(5);
anu.push_back(6);
auto it=upper_bound(anu.begin(),anu.end(),3);
cout<<*it;//4 and for lower_bond 3


    return 0;
}


