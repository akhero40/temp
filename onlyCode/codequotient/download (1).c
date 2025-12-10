#include <stdio.h>
merge(int a[],int arr[],int c[])
{int k=0;
    for(int i=0;i<10;i++){
        c[k]=a[i];
        k++;
    }
    for(int j=0;j<10;j++)
    {
        c[k]=arr[j];
        k++;
    }
}
swap(int *a,int *b)
{
    int temp;
    temp=*a;
    *a=*b;
    temp=*b;
}
sort(int c[])
{int z=0;
    for(int i=0;i<9;i++)
    {
        for(int j=0;j<10-1-i;j++)
        {
            if(c[i]>c[i+1])
            {
                swap(c[i],c[i+1]);
                z++;
            }
        }
        if(z==0)
        break;
    }
}
int main()
{
int a[10]={1,4,7,8,19,23,25,27,31,38};
int arr[10]={23,25,27,29,34,36,37,39,40,45};
int c[20];
merge(a,arr,c);
int k=39;
sort(c);
int n=0;
for(int i=0;i<20;i++)
{
    if(k==c[i])
    {
        n++;
        printf(" found at %d",i);
    }
}
if(n==0)
printf("no such element exist");

    return 0;
}