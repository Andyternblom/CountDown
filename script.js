const countDown = document.getElementById('countdown');
const inputDate = document.getElementById('input-date');
const btnOk = document.getElementById('btn-ok');

btnOk.addEventListener("click", ()=>{

if(!inputDate.value){
    alert("Please enter a date");
    return;
}
setInterval(()=>{
   const now = new Date();
const targetDate = new Date(inputDate.value);
const days = Math.floor((targetDate-now)/(1000*60*60*24));
const hours = Math.floor((targetDate-now)%(1000*24*60*60)/(1000*60*60));
const minutes = Math.floor((targetDate-now)%(1000*60*60)/(1000*60));
const seconds = Math.floor((targetDate-now)%(1000*60)/(1000));  

countDown.textContent = `Days: ${days} Hours: ${hours} Minutes: ${minutes} Seconds: ${seconds}`
if(targetDate-now ===0){
    countDown.textContent = "the end";
}
},1000)

})