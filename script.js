const popup=document.getElementById('popup');
document.getElementById('openLogin').onclick=()=>{popup.classList.remove('hidden');};
document.getElementById('loginBtn').onclick=()=>{
const email=document.getElementById('email').value;
if(!email){alert('Wpisz login');return;}
popup.classList.add('hidden');
document.getElementById('dashboard').classList.remove('hidden');
document.getElementById('nick').innerText=email;
document.getElementById('kills').innerText=Math.floor(Math.random()*90000)+10000;
document.getElementById('deaths').innerText=Math.floor(Math.random()*5000)+100;
document.getElementById('playtime').innerText=Math.floor(Math.random()*4000)+'h';
};
