// let n = parseInt(prompt("enter a number : "));

// let ans =  1;

// for (let i=2; i<=n.length; i++){

//     ans = ans*i;
// }

// console.log(ans);

//  let num=parseInt(prompt("enter a number: "))
//  let fac=1;

// function factorial(){
   
   
//     for(let i=1;i<=num;i++){
//         fac*=i;
//     }
    
    
// }

// console.log(fac);


function sum(){
    let num=parseInt(prompt("enter a number"))
    let sum=0;
    while(num!=0){
          let last=Math.floor(num%10);
           sum+=last;
           Math.floor(num/=10)

    

    }
    alert(sum);
}

sum();


