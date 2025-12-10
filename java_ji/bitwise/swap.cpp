#include <vector>
#include <string>

#include <iostream>
#include <algorithm>

using namespace std;
int main() {
   
   int a;
   int b;
 cin>>a;
   cin>>b;

   a=(a^b);
   b=(a^b);
   a=(a^b);
   cout<<a<<b;


    return 0; // Indicates successful program execution
}