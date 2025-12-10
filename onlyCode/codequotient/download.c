#include <stdio.h>
int main()
{
int arr[20]={12,14,15,17,19,20,22,25,29,34,36,39,42,43,54,57,59,63,78,98};
int st=0;int end=19;
int k=19;
int mid=0;
int f=0;
int d;
while(st<=end)
{
    mid=(st+end)/2;
    if(arr[mid]==k)
    {d=mid;
        f=1;
        break;
    }
    else if(arr[mid]>k)
    {
        end=mid-1;
    }
    else{
        st=mid+1;
    }
}
if(f==1)
printf("hur %d",d);
else 
printf("bhaak");
    return 0;
}