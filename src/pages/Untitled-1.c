// Online C compiler to run C program online
#include <stdio.h>

double getsquare(double *ptr);

int main() {

double number,result;

printf("Enter a number:");
scanf("%lf",&number);
result=getsquare(&number);
printf("square of number:%.2f",result);
    return 0;
}
double getsquare(double *ptr){
    return *ptr * *ptr;
}