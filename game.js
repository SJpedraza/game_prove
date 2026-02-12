let secretnum = Math.floor(Math.random()*100)+1;
function guess(userNumber){
let diference = Math.abs(secretnum-userNumber)
if(diference === 0){
    console.log("lo logro señor");
}else if(diference <=5){
    console.log("estas cerca..");
}
}