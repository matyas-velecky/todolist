const addBtn = document.getElementById('add');
const pupUp = document.getElementById('pupUp-box');
const todoBox = document.getElementById('todo-box-form');
const form = document.getElementById('pupUp');
const errorMessage = document.getElementById('error-message');

async function loadTodos() {
    
    const response = await fetch('/display');
    const text = await response.text();
    todoBox.innerHTML = text;
}


addBtn.addEventListener("click", ()=>{
    pupUp.classList.remove('d-none');
    addBtn.style.display = 'none';
});


form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorMessage.textContent = '';
    const submitButton = form.querySelector('#doneBtn');

    try {
        
        submitButton.disabled = true;

        const formData = new FormData(form);
        const response = await fetch('/todos', {
            method: 'POST',
            body: new URLSearchParams(formData)
        });

        if (!response.ok) {
            errorMessage.textContent = await response.text();
            return;
        }

        
        form.reset();
        pupUp.classList.add('d-none');
        addBtn.style.display = 'block';
        loadTodos();
    } catch (error) {
        
        errorMessage.textContent = 'Nepodařilo se uložit úkol. Zkus to znovu.';
    } finally {
        submitButton.disabled = false;
    }
});

todoBox.addEventListener('change', async (event) => {
    const checkbox = event.target.closest('.todo-checkbox');

    if (!checkbox || !checkbox.checked) {
        return;
    }

    const todoId = checkbox.dataset.todoId;

    try {
        const response = await fetch(`/todos/${todoId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            checkbox.checked = false;
            return;
        }

        await loadTodos();
    } catch (error) {
        checkbox.checked = false;
    }
});


document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
});