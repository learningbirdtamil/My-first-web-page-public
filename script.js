const btnEl = document.queryselector (".btn");
const inputEl = document.getElementById("input");
const copyIconEl=document.queryselector(".fa-copy");
const alertContainerEl=document.querySelector(".alert-container");
btnEl.addEventListener("click",()=>{
    createPassword();
});

copyIconEl.addEventListener("click",()=>{
    copyPassword();
    if(inputElvalue){
    alertContainerEl.classList.remove("active");
    setTimeout(()=>{
alertContainerElclassList.add("active");
    },3000);
}
});

function createPassword(){
const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*(){}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const passwordLength=12;
let password=""
for (let index=0; index<passwordLength; index++) {
    const randomNum=Math.floor(Math.random()*chars.length)
    password+=chars.substring(randomNum, randomNum+1);
   
    console.log(randomNum, password);
}
inputEl.value=password;
alertContainerEl.innerText=password+" copied!"
}
function copyPassword(){
    inputElselect();
    inputEl.setSelectionRange(0,9999);
    navigator.clipboard.writeText(inputEl.value);
    
}
