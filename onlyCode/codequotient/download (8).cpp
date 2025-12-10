#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
void revit(string &s)
{
int j=s.length()-1;
char temp;
for(int i=0;j>i;i++)
    {
     temp=s[i];
      s[i]=s[j];
     s[j]=temp;
      j--;
    }
}
int main()
{
    string a="anurag is great";
    
    
    revit(a);
    for(int i=0;i<a.length();i++)
    {
        cout<<a[i];
    }
   return 0;
}