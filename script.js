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
            <div id="taskBox">
                        <input type="textbox" class="taskTextBox" id="taskTextBox" name="" placeholder="Add task">
                        <button id="addBtn" onclick="addTask()">+</button>
                        
                    </div>
        `;

        container.appendChild(newRow);


    }
}


function addList(){
    const listBox = document.getElementById("listBox");
    const listMain = document.getElementById("listMain");
    const listAdd = document.getElementById("listAdd");

    const newCol = document.createElement("div");

 

    newCol.innerHTML = `
            <div class="listMain" id="listMain">

                <div id="listTopic">
                    
                </div>

                <div id="container">
                    <div id="taskBox">
                        <input type="textbox" class="taskTextBox" id="taskTextBox" name="" placeholder="Add task">
                        <button id="addBtn" onclick="addTask()">+</button>  
                    </div>
                </div>

            </div>
        `;

        listBox.insertBefore(newCol, listAdd);

}