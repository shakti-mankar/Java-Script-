document.getElementById("pl1").addEventListener( "click" , playstart);


let lft=195;
 let playint;


    function kickplay1() {

        lft = lft+5;

        let ballObj = document.getElementById("ball");
        ballObj.style.left=lft+"px";

        if (lft>=1275) {

            clearInterval(playint);

        }

    }

    function playstart() {

        playint = setInterval( kickplay1 , 10);
    }

