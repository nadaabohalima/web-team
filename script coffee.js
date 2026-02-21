function showTip(){
const tips=[
"Drink coffee in the morning",
"Use fresh beans",
"Don't boil coffee",
"Add cinnamon flavor",
"Drink water after coffee"
];
document.getElementById("tip").innerText =
tips[Math.floor(Math.random()*tips.length)];
}

function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u==="admin" && p==="1234"){
document.getElementById("msg").innerText="Login successful ✅";
}
else{
document.getElementById("msg").innerText="Wrong login ❌";
}
}