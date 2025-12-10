#include<iostream>
#include<cstdio>
#include<stdio.h>
#include<cmath>
using namespace std;
#define x1 1
#define x2 x1,x1
#define x4 x2,x2
#define x8 x4,x4
#define x16 x8,x8


int main()
{
    int anu[]={x16,x16,x16,x16,x16,x16,x16};//tota 16*8=128 ,so 128 "one" is stored.
   // cout<<sizeof(anu)/sizeof(int);
    for(int i=0;i<50;i++){
       cout<<anu[i]<<" ";
   }

   return 0;
}