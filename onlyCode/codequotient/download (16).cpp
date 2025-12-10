#include<iostream>
#include<cstdio>
#include<cmath>
using namespace std;
class vehicle{
    protected:
    int max_speed;
    int tyre;
    public:
    
    vehicle(int max,int tyr)
    {
        max_speed=max;
        tyre=tyr;
    }
};
class car:public vehicle{
    protected:
    int seat;
    public:
    car(int max,int tyr,int seat):vehicle(max,tyr)
    {
        this->seat=seat;
    }
};
class honda:public car{
    string name;
    public:
    honda(int max,int tyr,int seat,string naam):car(max,tyr,seat){
        name=naam;
    }
void display(){
    cout<<"Car name: "<<name<<endl;
    cout<<"Seating Capacity: "<<seat<<endl;
    cout<<"tyres: "<<tyre<<endl;
    cout<<"Max Speed: "<<max_speed<<endl;
}

};

int main()
{string s="honda amze";
    honda d(430,6,6,s);
    d.display();

   return 0;
}