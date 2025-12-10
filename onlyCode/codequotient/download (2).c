#include <stdio.h>
int main()
{
    int n=4;
int a[n][n];
for(int i=0;i<n;i++)
{
    for(int j=0;j<n;j++)
    {
        scanf("%d ",&a[i][j]);
    }
    printf("\n");
}
int i;
int s;
for(int j=0;j<n;j++)
{i=0;
   s=j;
   while(s>=0)
   {
printf("%d ",a[i][s]);
s--;
i++;
   }

}

int j;
for(int i=1;i<n;i++)
{
    j=3;
    s=i;
    while(s<=3)
    {
        printf("%d ",a[s][j]);
        j--;
        s++;
    }
}


    return 0;
}