document.getElementById("box1").addEventListener("click" , display1);

function display1(Event) {

    if (Event.target.id == "box1") {

        console.log("This is grandfather area!!!")
    }

    else if (Event.target.id == "box2") {

        console.log("This is father area!!");

}

else {
    console.log("This is child area!!");
}
}