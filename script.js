const popup = document.getElementById("popup");
const nobtn = document.getElementById("btnno");
const yesbtn = document.getElementById("btnyes");
const pic = document.getElementById("pic");

nobtn.addEventListener("click", () =>{
     popup.style.display="none";
    pic.style.display="block";

    pic.style.left="50%";
    pic.style.top="50%";
    pic.style.transform = "translate(-50%, -50%)";
 
});

yesbtn.addEventListener("click", () =>{
    const x = Math.random() * (window.innerWidth - 300);
 const y = Math.random() * (window.innerHeight - 200);

 popup.style.left= `${x}px`;
 popup.style.top= `${y}px`;
   
});