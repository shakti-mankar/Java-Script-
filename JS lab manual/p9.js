let numbers =[1,2,3,4,5,6,7,8,9];

let evencount = 0;
let oddcount = 0;

for (let i= 0 ; i<=numbers.length; i++){

    if (numbers[i] % 2 == 0){

        evencount++;
    }

    else {
        oddcount++;
    }
}

console.log("total Even : " + evencount);
console.log("total Odd : " + oddcount);
