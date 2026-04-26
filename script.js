const USER = "Hasbi";
const PASS = "123";

let holidays = ["2026-01-01","2026-12-25"];

let amount = localStorage.getItem("amount") || 5000;
let data = JSON.parse(localStorage.getItem("data")) || {};

function login(){
let u = username.value;
let p = password.value;

if(u===USER && p===PASS){
localStorage.setItem("login",true);
start();
} else {
error.innerText = "Wrong login!";
}
}

function logout(){
localStorage.removeItem("login");
location.reload();
}

function start(){
loginPage.classList.add("hidden");
app.classList.remove("hidden");
amountInput.value = amount;
generate();
}

function updateAmount(){
amount = amountInput.value;
localStorage.setItem("amount",amount);
generate();
}

function generate(){
list.innerHTML = "";

let today = new Date();
let saved = 0;
let target = 0;

for(let i=0;i<84;i++){
let d = new Date(today);
d.setDate(today.getDate()+i);

let day = d.getDay();
let dateStr = d.toISOString().split("T")[0];

if(day===0||day===6) continue;
if(holidays.includes(dateStr)) continue;

target += +amount;

let checked = data[dateStr] || false;
if(checked) saved += +amount;

let div = document.createElement("div");
div.className="item";

div.innerHTML = `
  <p>${d.toDateString()}</p>
  <h3>Rp ${amount}</h3>
  <input type="checkbox" ${checked?"checked":""}
  onchange="toggle('${dateStr}',this.checked)">
`;

list.appendChild(div);

}

savedEl.innerText = "Rp "+saved;
targetEl.innerText = "Rp "+target;

let percent = (saved/target)*100 || 0;
progress.style.width = percent+"%";
}

function toggle(date,val){
data[date]=val;
localStorage.setItem("data",JSON.stringify(data));
generate();
}

if(localStorage.getItem("login")){
start();
}