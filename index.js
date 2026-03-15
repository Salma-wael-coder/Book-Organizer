let light = document.getElementById("light");
let dark = document.getElementById("dark");
dark.onclick = function(){
    document.body.style.background = "black";
    document.body.style.color = "white";
   
}
light.onclick = function(){
    document.body.style.background = "white";
    document.body.style.color = "black";
   
}
 let clear = document.getElementById("clear");
let submit = document.getElementById("btn");
let added = document.getElementById("bookadded");
 let title = document.getElementById("title");
let author = document.getElementById("author");
let isbn = document.getElementById("isbn");
submit.onclick = function(){
let p1 = document.createElement("p");
let p2 = document.createElement("p");
let p3 = document.createElement("p");
p1.textContent = title.value;
p2.textContent = author.value;
p3.textContent = isbn.value;
let del = document.createElement("button");
 let divv = document.createElement("div");
 divv.id = "pa";
 
del.style.background =  "rgba(190, 50, 50, 0.712)";
del.onclick = function(){
    p1.remove();
     p2.remove();
      p3.remove();

    del.style.display = 'none';
}

clear.onclick = function(){
    added.remove();
}
del.textContent = "X";

   
  added.appendChild(del);
  added.appendChild(divv);
  divv.appendChild(p1);
   divv.appendChild(p2);
    divv.appendChild(p3);
    divv.appendChild(del);
  

  
 

}