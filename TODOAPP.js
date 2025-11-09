let arr=JSON.parse(localStorage.getItem("student"))||[];
let text= document.getElementById("text");
let submit=document.getElementById("submit");
let list=document.getElementById("list");
let form=document.getElementById("form");
let container=document.getElementById("container");
submit.addEventListener("click",(e)=>{
    e.preventDefault();
    let li=document.createElement("li");
    li.innerText=text.value;
    let ob={
        task:text.value           //store value cannot element
    };
    arr.push(ob);
    localStorage.setItem("student",JSON.stringify(arr));
    let complete=document.createElement("button");
    complete.innerText="Complete";
    let del = document.createElement("button");   //not use "delete" as variable
    del.innerText="Delete";
    complete.classList.add("complete-btn");
    del.classList.add("delete-btn");
    li.appendChild(complete);
    li.appendChild(del);
    list.appendChild(li);
    if(!container.contains(list)){
        container.appendChild(list);
    }
   // form.style.display="none" ;  //make sure to write in " ";
    complete.addEventListener("click",()=>{
        li.style.textDecoration="line-through";
    });
    del.addEventListener("click",()=>{
         arr = arr.filter(item => item.task !== text.value);
    localStorage.setItem("student", JSON.stringify(arr));
         li.remove();
    });
    let upd=document.createElement("button");
    upd.innerText="Update";
    li.appendChild(upd);
    upd.addEventListener("click",()=>{
        let newname=prompt("Update task name :",text.value );
         if (newname && newname.trim() !== "") {
      li.childNodes[0].nodeValue = newname; /* update text in UI ,li is the <li> element showing the task text + buttons.childNodes[0] → refers to the first child of <li>, which is the text node (the actual task name before buttons).

    .nodeValue = newname → replaces the old task text with the new one entered by user.*/
      arr = arr.map((item) =>
        item.task === text.value ? { task: newname.trim() } : item
      );
      localStorage.setItem("student", JSON.stringify(arr));
    }
    })
})
function render(){
    for(let v of arr){
    let li=document.createElement("li");
    li.innerText=v.task;
    let complete=document.createElement("button");
    complete.innerText="Complete";
    let del = document.createElement("button");   //not use "delete" as variable
    del.innerText="Delete";
    complete.classList.add("complete-btn");
    del.classList.add("delete-btn");
    li.appendChild(complete);
    li.appendChild(del);
    list.appendChild(li);
    if(!container.contains(list)){
        container.appendChild(list);
    }
   // form.style.display="none" ;  //make sure to write in " ";
    complete.addEventListener("click",()=>{
        li.style.textDecoration="line-through";
    });
    del.addEventListener("click",()=>{
         li.remove();
    });
    }
}
render();