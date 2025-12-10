#include<iostream>
#include<cstdio>
#include<cmath>
#include<cstring>
using namespace std;
 class cwh{
        protected:
        char title[30];
        float rating;
        public:
        cwh(char *s,float t)
        {
            strcpy(title,s);
            rating=t;
        }
     virtual  void display()
        {
cout<<"bogus";
        }
    };
    class cwhvideo:public cwh{
        int videolen;
        public:
        cwhvideo(char *s,float t,int vl):cwh(s,t)
        {
            videolen=vl;
        }
        void display()
        {
            cout<<"the title is "<<title<<"and rating is "<<rating<<endl;
            cout<<"the video length is "<<videolen<<endl;
        }
    };
    class cwh_word:public cwh{
        int word;
        public:
        cwh_word(char *s,float t,int vl):cwh(s,t)
        {
            word=vl;
        }
        void display()
        {
            cout<<"the title is "<<title<<" and rating is "<<rating<<endl;
            cout<<"the words is "<<word<<endl;
        }
    };
int main()
{
   char *title=new char[30];
   float rating;
   int vl,w;

   title="anurag iis hero";
   vl=4;
   rating=6.7;
   w=3400;

   cwhvideo anu(title,rating,vl);
   //anu.display();

     title="anurag is heroics";
   vl=4;
   rating=6.7;
   w=3400;

   cwh_word anutext(title,rating,w);
  // anutext.display();

   cwh *anurag[2];//pointer of base class;
   anurag[0]=&anu;
anurag[1]=&anutext;
anurag[0]->display();
anurag[1]->display();
   return 0;
}