function updateTime(){

let now = new Date()

document.getElementById("datetime").innerHTML =
now.toLocaleDateString() + " " + now.toLocaleTimeString()

}

setInterval(updateTime,1000)

function showMessage(){
alert("Searching eco tourist spots near you")
}