#include<iostream>
#include<cstdio>
#include<cmath>
#include<map>
#include<unordered_map> 
using namespace std;
int main()
{
    unordered_map<string,int> m;
    //insertion ways
  pair<string,int> p=make_pair("anurag",3);
  m.insert(p);
   //2
  pair<string,int> pair2("pretty",4);
  m.insert(pair2);
   //3
   m["singh"]=5;
//update 'singh';
m["singh"]=3;
//searching
cout<<m["singh"]<<endl;
cout<<m.at("pretty")<<endl;
//size
cout<<"size="<<" "<<m.size()<<endl;
//to check presence
cout<<m.count("pretty")<<endl;
//to erase
//m.erase("singh");
cout<<"size="<<" "<<m.size()<<endl;
//to traverse
for(auto i:m){
cout<<i.first<<" "<<i.second<<" ";
}
cout<<endl;
//iterator
unordered_map<string,int>::iterator it=m.begin();
while(it!=m.end()){
    cout<<it->first<<" "<<it->second<<" ";
    it++;
}
cout<<endl;
  
   return 0;
}