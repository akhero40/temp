#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
#include<map>
using namespace std;
int main(){
   map<pair<int,int>,int> mp;
   mp[{2,5}]=4;
   mp[{1, 6}] = 5;
    mp[{7, 1}] = 3;
    mp[{9, 3}] = 1;
    mp[{5, 6}] = 3;

    pair<int, int> target = {2, 5};
    auto it = mp.upper_bound(target);

    if (it != mp.end()) {
        cout << "Lower bound of {2, 5} is: {" 
             << it->first.first << ", " << it->first.second << "}" << endl;
    } else {
        cout << "No lower bound found." << endl;
    }
return 0;

}