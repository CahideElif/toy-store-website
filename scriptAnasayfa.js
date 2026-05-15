alert("ToysForKids internet sitesine hoşgeldiniz! Keyifli alışverişler dileriz :)")

let butonClick=document.querySelector("button");
function clickButton(){
    alert("Yanıt Kaydedildi! Teşekkür Ederiz :)");
}
butonClick.addEventListener("click",clickButton);

const openMenu=document.querySelector(".openMenu")
const closeMenu=document.querySelector(".closeMenu")
const hamburgerMenu=document.querySelector(".hamburgerMenu")
openMenu.addEventListener("click",()=>{
    hamburgerMenu.style.display="flex";
    hamburgerMenu.style.top="0";
});
closeMenu.addEventListener("click",()=>{
    hamburgerMenu.style.top="-100%"
});