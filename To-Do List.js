let addTaskButton = document.getElementById("btn");

addTaskButton.addEventListener("click",function(){
    let TaskInput = document.getElementById("task");
    let Task = TaskInput.value;
    
    let TaskList = document.getElementById("list");
    let TaskItem = document.createElement("li");
    let Taskspan = document.createElement("span");

       Taskspan.textContent = Task;


       

       // Task ko delete karne ka function
       let deleteButton  = document.createElement("button");
       deleteButton.textContent = "Delete";

       let completeButton = document.createElement("button");
       completeButton.textContent = "Complete";
       Taskspan.appendChild(completeButton);

        completeButton.addEventListener("click",function(){
            Taskspan.setAttribute("class","complete");
            
        })
       
       Taskspan.appendChild(deleteButton);
       TaskItem.appendChild(Taskspan);
       TaskList.appendChild(TaskItem);

       deleteButton.addEventListener("click",function(){
        TaskList.removeChild(TaskItem);
       })

       if (Task != ""){
       TaskList.appendChild(TaskItem);
       }
       else{
        alert("Please Enter a Valid Task");
       }

       TaskInput.value = "";    // Task  input liya or cleae kiya 

       




    
})