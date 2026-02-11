int main(){
    int n, flag, i, j;
    scanf("%d", &n);

    if(n < 1){
        printf("NONE\n");
        return 0;
    }
    if(n == 2){
        printf("2\n");
        return 0;
    }

    int first = 1;   // <-- to control spacing

    for(i = 2; i < n; i++){
        flag = 1;

        for(j = 2; j <= i - 1; j++){
            if(i % j == 0){
                flag = 0;
                break;
            }
        }

        if(flag == 1){
            if(!first) printf(" ");   // print space BEFORE after first prime
            printf("%d", i);
            first = 0;
        }
    }
}