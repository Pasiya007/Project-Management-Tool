function addTask(){
    const container = document.getElementById("container");
    const input= document.getElementById("taskTextBox");
    const taskValue = input.value.trim();
    const addBtn = document.getElementById("addBtn");

    //alert messages
    if(taskValue == ""){
        alert("Please enter task");
    }

    else{
        const taskBox = document.createElement("div");
        taskBox.textContent = taskValue;
        taskBox.classList.add("taskTextBox");

        input.remove();
        addBtn.remove();

        container.appendChild(taskBox);

       

        const newRow = document.createElement("div");
        
        newRow.innerHTML = `
            <input type="textbox" class="taskTextBox" id="taskTextBox" name="" placeholder="Add task">
            <button id="addBtn" onclick="addTask()">+</button>
        `;

        container.appendChild(newRow);


    }
}