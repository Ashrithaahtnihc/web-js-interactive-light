let container=document.getElementById("container")

var newcolor;
for(let i=0;i<100;i++){
    let div=document.createElement("div")
    div.style.height="50px"
    div.style.width="50px"
    newcolor=randomColor();
    div.style.backgroundColor=newcolor;
    div.innerText=newcolor;
    div.style.fontSize="7px"
    container.appendChild(div)

    div.addEventListener("click",()=>{
        newcolor=randomColor();
        div.style.backgroundColor=newcolor;
        div.innerText=newcolor
    });
}

function randomColor(){
    let r=Math.floor(Math.random()*255);
    let g=Math.floor(Math.random()*255);
    let b=Math.floor(Math.random()*255);
    console.log(r,g,b);
    return `rgb(${r},${g},${b})`;
}
setInterval(()=>{
    document.body.style.backgroundColor=randomColor();
},100);