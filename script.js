const element=document.createElement("h1");
element.id="clock";
const add=document.getElementById("main");
add.append(element);
setInterval(()=>{
    const date=new Date();
    element.textContent=date.toLocaleTimeString();
},1000);
