console.log("Javascript connected!");


function stop() {
    let car1 = document.getElementById("car");
    let car2 = document.getElementById("carr");
    
    if (car1) {
        car1.style.animationPlayState = "paused";
    }
    
    if (car2) {
        car2.style.animationPlayState = "paused";
    }
    console.log("Cars paused!");
}

function go() {
    let car1 = document.getElementById("car");
    let car2 = document.getElementById("carr");
    
    if (car1) {
        car1.style.animationPlayState = "running";
    }
    
    if (car2) {
        car2.style.animationPlayState = "running";
    }
    
    console.log("Cars are moving!");
}

let night = true;
function moon() {
    if (night == true) {
        document.querySelector(".sun").src = "assets/moon.png";
    document.querySelector(".sun").style.width = "200px";

        night = false;
    } else {
        document.querySelector(".sun").src = "assets/sun.png";
        night = true;
    }
}




