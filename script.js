let box=document.querySelector(".box");
let object=document.querySelector(".object");
let body=document.body;
const rect = object.getBoundingClientRect();
let x=0;
let y=0;

window.addEventListener("keydown",(e)=>{
    if(e.key==="a"){
        x=-10;
        box.style.left=box.offsetLeft+x+"px";
    }else if(e.key==="d"){
        x=+10;
        box.style.left=box.offsetLeft+x+"px";
    }else if(e.key==="w"){
        y=-10;
        box.style.top=box.offsetTop+y+"px";
    }else if(e.key==="s"){
        y=+10;
        box.style.top=box.offsetTop+y+"px";
    }

    if (
    rect.left < box.offsetLeft &&
    rect.right > box.offsetLeft &&
    rect.top < box.offsetTop &&
    rect.bottom > box.offsetTop
    ) {
    body.style.backgroundColor = "green";
    }
})


