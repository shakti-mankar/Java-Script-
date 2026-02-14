function gdc(a,b) {
    while ( b !== 0) {

        let temp = b;
        b= a % b;
        a = temp;  

}

return a;

}

console.log(gdc( 48 , 18 ));