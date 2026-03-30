//  Selection des elements
const input = document.getElementById('taskInput');
const btn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

// ajouter tache
btn.addEventListener('click', () => {
    const taskText = input.value;

    if (taskText !== "") {
        // nouvelle element <li>
        const li = document.createElement('li');
        li.textContent = taskText;

        //  barrer la tache au clic
        li.addEventListener('click', () => {
            li.classList.toggle('completed');
        });

        // bouton de suppression
        const deleteBtn = document.createElement('span');
        deleteBtn.innerHTML = " ❌";
        deleteBtn.style.color = "red";
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            li.remove();
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);

        // Vider linput
        input.value = "";
    } else {
        alert("Veuillez saisir quelque chose !");
    }
});