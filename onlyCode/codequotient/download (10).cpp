#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
bool check(string &s)
{
    for(int i=0;i<s.length();i++)
    {
        for(int j=1;j<s.length();j++)
        {
            if(s[i]==s[j])
            return false;
        }
        
        return true;
    }
}
int main()
{string s="delhi was fuck";
bool y=check(s);
if(y==0)
cout<<"false";
else
cout<<"true";

   return 0;
}