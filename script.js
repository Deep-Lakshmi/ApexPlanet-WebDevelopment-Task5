const products=[
{name:"MacBook",price:1200},
{name:"iPhone",price:900},
{name:"Samsung",price:700},
{name:"AirPods",price:250}
];

let cart=0;

function renderProducts(){

const box=document.getElementById("products");
box.innerHTML="";

products.forEach(p=>{

box.innerHTML+=`
<div class="product">
<h3>${p.name}</h3>
<p>$${p.price}</p>
<button onclick="addCart()">Add to Cart</button>
</div>
`;

});

}

function addCart(){
cart++;
document.getElementById("cartCount").innerText=cart;
}

renderProducts();

/* Tasks */

let tasks=[];

function addTask(){

let input=document.getElementById("taskInput");

if(input.value){

tasks.push(input.value);

document.getElementById("taskList").innerHTML+=
`<li>${input.value}</li>`;

document.getElementById("taskCount").innerText=tasks.length;

input.value="";
}
}

/* Notes */

function saveNote(){

localStorage.setItem(
"note",
document.getElementById("noteInput").value
);

}

document.getElementById("noteInput").value=
localStorage.getItem("note")||"";

/* Theme */

function toggleTheme(){
document.body.classList.toggle("light");
}

/* Weather */

async function getWeather(){

const res=await fetch(
"https://api.open-meteo.com/v1/forecast?latitude=28&longitude=77&current_weather=true"
);

const data=await res.json();

document.getElementById("weather").innerText=
`${data.current_weather.temperature}°C`;

}

getWeather();

function toggleSidebar(){
document.querySelector(".sidebar").classList.toggle("hideSidebar");
}

function toggleSidebar(){
document
.querySelector(".sidebar")
.classList.toggle("hideSidebar");
}