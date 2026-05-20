let mode_switch = document.querySelector('.mode_switch');
const body = document.querySelector('body');
const top_h1 = document.querySelector('.top h1');
const inputbar = document.querySelector('.inputbar input')
const bottom = document.querySelector('.bottom');
const clear_completed = document.querySelector('.clear');
const all_completed = document.querySelector('#completed_number');
const all_total= document.querySelector('#total_number');
const all_pending = document.querySelector('#pending_number');


let theme = localStorage.getItem('theme');

if (theme === 'dark') {
    console.log('yeah it is black');
    body.classList.add('body_dark');


    if (brightness.classList.contains('fa-explosion')) {
        console.log('yes it contains icons');
        brightness.classList.replace('fa-explosion', 'fa-moon');
    } else {
        console.log('i dont think so');
        brightness.classList.replace('fa-moon', 'fa-explosion');
    }

} else {
    console.log('no its not black');
    body.classList.remove('body_dark');
}


function mode() {
    console.log('mode clicked');
    body.classList.toggle('body_dark');
    // console.log(deletes);
    // let brightness_icon = 'fa-solid fa-explosion';
    if (brightness.classList.contains('fa-explosion')) {
        console.log('yes it contains icons');
        brightness.classList.replace('fa-explosion', 'fa-moon');
        localStorage.setItem('theme', 'dark')

    } else {
        console.log('i dont think so');
        brightness.classList.replace('fa-moon', 'fa-explosion');
        localStorage.setItem('theme', 'light')

    }


    // localStorage.clear()
    console.log(localStorage);

    console.log(theme);



};

const todocontainer = document.querySelector('.todocontainer');

let savedText = JSON.parse(localStorage.getItem('textContent')) || [];
let arraycount = 0;

function updateTask(){
    let completed_num = savedText.filter(task => (task.completed === true)).length;

    let pending_num = savedText.filter(task => (task.completed === false)).length;

    let total_num = savedText.length;

console.log(pending_num);
console.log(completed_num);
console.log(total_num);


all_completed.textContent = completed_num;
all_pending.textContent = pending_num;
all_total.textContent = total_num;
};

function add() {
    console.log('add button clicked');
    let text = inputbar.value;
    if (!text) return
    console.log(text);
    let todo_content = {
        id: Date.now(),
        data: text,
        time: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        }),
        day: new Date().toLocaleDateString('en-US', {
            weekday: 'short'
        }),
        completed : false
    };

    console.log(todo_content)
    savedText.push(todo_content);
    localStorage.setItem('textContent', JSON.stringify(savedText));


    console.log(savedText);
    // alert('yes oo')

    displayTodo();
    updateTask();

}
inputbar.addEventListener('keydown', (e)=> {
    if (e.key === 'Enter') {
        console.log('Enter key clicked');
        add();
        
    }
})

console.log(savedText);


function displayTodo() {
    todocontainer.innerHTML = "";
    inputbar.value = ''; 

    let count = 0;

savedText.forEach(box => {
    console.log(box);
    console.log('is among');
    let todobox = document.createElement('div');
    todobox.className = 'todobox';

    todobox.dataset.id = box.id;
    let content = document.createElement('div');
    content.className = 'content';

    todobox.append(content);
    let content_text = document.createElement('textarea');
    content_text.setAttribute('id', 'text');
    content_text.className = 'content_text'
    let content_date = document.createElement('p');
    content_date.setAttribute('id', 'dates');

    content_text.value = box.data;
    content_text.readOnly = true;
    content_text.addEventListener('click', (e)=> {
    e.stopPropagation();
    });

    content_date.innerHTML = `<i class="fa-regular fa-calendar"></i> ${box.day} - ${box.time}`

    content.append(content_text, content_date);
    todocontainer.prepend(todobox);

    let check = document.createElement('div');
    check.className = 'check';
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';
    checkbox.style.pointerEvents = 'none';
    check.append(checkbox);




    let del_edit = document.createElement('div');
    del_edit.className = 'del_edit';
        let edit_btn = document.createElement('i');
    edit_btn.innerHTML = '<i class="fa-regular fa-pen-to-square"  id="edit"></i>'

    let delbtn = document.createElement('i');
    delbtn.innerHTML = '<i class="fa-regular fa-trash-can" id="deletes"></i>';

    del_edit.append(edit_btn, delbtn);

    todobox.append(check, content, del_edit);
    console.log(todobox.dataset.id)

// ===== creating the is completed feature =====
    if (box.completed === true) {
        checkbox.checked = true;
        content_text.style.textDecoration = 'line-through';
        content_date.style.textDecoration = 'line-through';
        
        
    }else{
        checkbox.checked = false;
        content_text.style.textDecoration = 'none';
        content_date.style.textDecoration = 'none';

    };

// ===== creating the edit button and feature =====

edit_btn.addEventListener('click', (e)=> {
    e.stopPropagation();
    if (content_text.readOnly) {
    console.log('edit btn clicked');
    content_text.readOnly = !true;

    content_text.classList.add('text_edit');


    edit_btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    edit_btn.classList.add('text_edit_btn');

    
    } else {
    console.log('edit btn canceled');
    edit_btn.innerHTML = '<i class="fa-regular fa-pen-to-square"  id="edit"></i>';
    edit_btn.classList.remove('text_edit_btn');
    content_text.classList.remove('text_edit');
    content_text.readOnly = true;
    let newTest = content_text.value;

if (box.id === Number(todobox.dataset.id)) {
    console.log('yes');
    console.log(box.id + 'is the box id');
    console.log(todobox.dataset.id + 'is the todobox id');
} else {
    console.log('no');
    //console.log(edit.id);
    console.log(todobox.id)
};

savedText = savedText.map(edit => {
    if (edit.id === box.id) {
        return {
            ...edit,
            data: newTest
        }
    } else {
        return edit;
    }


})


console.log(newTest)

            }

            localStorage.setItem('textContent',
JSON.stringify(savedText));

        });


 // ===== creating the delete function =====

delbtn.addEventListener('click', (e)=> {
    e.stopPropagation();
    console.log('delbtn clicked');
    savedText = savedText.filter(del => del.id !== box.id);


    localStorage.setItem('textContent',
JSON.stringify(savedText));
    //todobox.remove();
    todobox.classList.add('animate');
    todobox.addEventListener('transitionend',
()=> {
    todobox.remove();
})
updateTask();
        });


// ===== making the todobox to react on click =====

todobox.addEventListener('click', ()=> {
    console.log('todobox clicked');

savedText = savedText.map(todo =>{
    if(todo.id === box.id){
        console.log('They are the same');
        
        console.log(todo.id);
        console.log(box.id);
        

        return {
            ...todo,
            completed: !todo.completed
        };
    }else{
        console.log('is not the same');
        console.log(todo.id);
        console.log(box.id);
        console.log(todo);
        
        return todo;
    }
    
})
localStorage.setItem('textContent', JSON.stringify(savedText));
    displayTodo();
    updateTask()
        });


    })
    
    
}
// console.log(savedText.length) ;

clear_completed.addEventListener('click', ()=>{
    
    clear_completed.classList.add('cleared');
    setTimeout(()=> {
    clear_completed.classList.remove('cleared');
},100);
console.log('completed task clicked');
savedText = savedText.filter(clear => !clear.completed);
// todobox.classList.add('.animate')

localStorage.setItem('textContent', JSON.stringify(savedText));

updateTask();
displayTodo();


})




displayTodo();
updateTask();
//localStorage.clear();
