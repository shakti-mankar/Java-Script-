document.getElementById("btn1").addEventListener("click",myPass);

function myPass() {

    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()";
    let strlen = str.length;
    let password=" ";

    for ( var i=0; i<=7; i++){

        const idxNo=Math.floor((Math.random()*strlen));
        const ans=str.charAt(idxNo);

        password+=ans ;
        
    }

    document.getElementById("demo").innerHTML=password;
}