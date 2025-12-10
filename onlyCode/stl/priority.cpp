#include<iostream>
#include<cstdio>
#include<cmath>
#include<bits/stdc++.h>
#include <queue>
using namespace std;
int main(){
   priority_queue<int> q;//max-heap, at top the greatest number will bes stored
   q.push(5);
   q.push(6);
   q.push(3);
   cout<<q.top();//here the maximum value stored in top, no matter what goes in last
//    cout<<q.back();no available
// queue<int> q1;
// q1.push(6);
// q1.push(2);
// q1.push(4);
// q1.pop();
// cout<<q1.back();
priority_queue<int,vector<int>,greater<int>> qu;//it stores the min number at the top.
return 0;

}