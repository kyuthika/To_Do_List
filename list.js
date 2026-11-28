const input=document.querySelector(".div2 input");
const addBtn=document.querySelector(".div2 button");
const list=document.getElementById("task-list");

addBtn.addEventListener("click",()=>{
    const textinput=input.value.trim();
    if(textinput===" ") return;

    const li=document.createElement("li");
    li.textContent=textinput;

    li.addEventListener("click",()=>{
        li.classList.toggle("completed");
    });

    list.appendChild(li);

    input.value="";
});
