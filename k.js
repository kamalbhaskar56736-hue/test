  let loader=document.getElementById("loader");
  let box=document.getElementsByClassName("box");

  async function getData(){
     
      try{
      const response =await fetch("https://jsonplaceholder.typicode.com/todos")
      const get= response.json();
      loader.style.display="none"
      let box = document.createElement("box").innerHTML=`
     <p>${get.userId}</p>
     <h1 >${get.tittle}</h1>
     <p>${get.completed}</p>
     <p>${get.id}</p>
     `
     
     
      appendchild(box);
     
    }
    
    catch(err){
        console.log("error",err);
    }

  }

