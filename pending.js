let mode_switch = document.querySelector('.mode_switch');
const body = document.querySelector('body');
const top_h1 = document.querySelector('.top h1');
const inputbar = document.querySelector('.inputbar input')
const bottom = document.querySelector('.bottom');
const clear_completed = document.querySelector('.clear');


let theme = localStorage.getItem('theme');

if (theme === 'dark') {
    console.log('yeah it is black');
    body.classList.add('body_dark');

    
    if (brightness.classList.contains('fa-explosion') ) {
        console.log('yes it contains icons');
        brightness.classList.replace('fa-explosion', 'fa-moon');
    }else{
        console.log('i dont think so');
        brightness.classList.replace('fa-moon', 'fa-explosion');
    }
    
}else{
    console.log('no its not black');
    body.classList.remove('body_dark');
}


function mode(){
    console.log('mode clicked');
    body.classList.toggle('body_dark');
        // console.log(deletes);
    // let brightness_icon = 'fa-solid fa-explosion';
    if (brightness.classList.contains('fa-explosion') ) {
        console.log('yes it contains icons');
        brightness.classList.replace('fa-explosion', 'fa-moon');
        localStorage.setItem('theme', 'dark')
        
    }else{
        console.log('i dont think so');
        brightness.classList.replace('fa-moon', 'fa-explosion');
        localStorage.setItem('theme', 'light')
        
    }
    
    
    // localStorage.clear()
console.log(localStorage);

    console.log(theme);


    
};
const todocontainer = document.querySelector('.todocontainer');

function renderPending(){
let savedText = JSON.parse(localStorage.getItem('textContent')) || [];
let pending_task = savedText.filter(task => (task.completed === false));


console.log(savedText);
console.log(pending_task);





todocontainer.innerHTML ='';

pending_task.forEach(box =>{
   
    console.log(box);
    console.log('is among');
    let todobox = document.createElement('div');
    todobox.className = 'todobox';
   
    todobox.dataset.id = box.id;
    let content = document.createElement('div');
    content.className = 'content';
    
    todobox.append(content);
    let content_text = document.createElement('textarea');
    content_text.setAttribute('id','text');
    content_text.className = 'content_text'
    let content_date = document.createElement('p');
    content_date.setAttribute('id','dates');
    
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
    
// ===== creating edit function =====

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



// creating the delete feature =====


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
        });


// ===== making the todobox to move to completed if clicked =====

todobox.addEventListener('click', ()=> {
    console.log(todobox);
    savedText = savedText.map(task => {
        if (task.id === box.id) {
            console.log('yes the box is equal to the task');
            console.log(box.id);
            console.log(task.id);
            return{
                ...task,
                completed : !task.completed
            }
            
        }else{
                return task
            }
            

    });
    localStorage.setItem('textContent', JSON.stringify(savedText));
    todobox.classList.add('pending_animate');
    todobox.addEventListener('transitionend', ()=>{
        renderPending();

    })
});



// edit_btn.addEventListener('click', (e)=> {
//     e.stopPropagation();
//     if (content_text.readOnly) {
//     console.log('edit btn clicked');
//     content_text.readOnly = !true;

//     content_text.classList.add('text_edit');
// console.log(savedbox.id);
// console.log(box.data_id)

//     edit_btn.innerHTML = '<i class="fa-solid fa-check"></i>';
//     edit_btn.classList.add('text_edit_btn');
//     } else {
//     console.log('edit btn canceled');
//     edit_btn.innerHTML = '<i class="fa-regular fa-pen-to-square"  id="edit"></i>';
//     edit_btn.classList.remove('text_edit_btn');
//     content_text.classList.remove('text_edit');
//     content_text.readOnly = true;
//     let newTest = content_text.value;

// if (savedbox.id === Number(todobox.dataset.id)) {
//     console.log('yes');
//     console.log(box.id + 'is the box id');
//     console.log(todobox.dataset.id + 'is the todobox id');
// } else {
//     console.log('no');
//     //console.log(edit.id);
//     console.log(todobox.id)
// };

// savedText = savedText.map(edit => {
//     if (edit.id === box.id) {
//         return {
//             ...edit,
//             data: newTest
//         }
//     } else {
//         return edit;
//     }


// })


// console.log(newTest)

//             }

//             localStorage.setItem('textContent',
// JSON.stringify(savedText));

//         });


});


inputbar.addEventListener('input', ()=> {
    let searchText = inputbar.value.toLowerCase();
    console.log(searchText);
    search_data = savedText.filter(task =>{
    return !task.completed && task.data.toLowerCase().includes(searchText)
});

    todocontainer.innerHTML = '';
    search_data.forEach(box =>{
        
    console.log(box);
    console.log('is among');
    let todobox = document.createElement('div');
    todobox.className = 'todobox';
   
    todobox.dataset.id = box.id;
    let content = document.createElement('div');
    content.className = 'content';
    
    todobox.append(content);
    let content_text = document.createElement('textarea');
    content_text.setAttribute('id','text');
    content_text.className = 'content_text'
    let content_date = document.createElement('p');
    content_date.setAttribute('id','dates');
    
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
    
// ===== creating edit function =====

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



// creating the delete feature =====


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
        });


// ===== making the todobox to move to completed if clicked =====

todobox.addEventListener('click', ()=> {
    console.log(todobox);
    savedText = savedText.map(task => {
        if (task.id === box.id) {
            console.log('yes the box is equal to the task');
            console.log(box.id);
            console.log(task.id);
            return{
                ...task,
                completed : !task.completed
            }
            
        }else{
                return task
            }
            

    });
    localStorage.setItem('textContent', JSON.stringify(savedText));
    todobox.classList.add('pending_animate');
    todobox.addEventListener('transitionend', ()=>{
        renderPending();

    })
});
    })
    
    
})
};

renderPending();

 
    // searchbox.addEventListener('input', () => {
    //     searchtext = searchbox.value.toLowerCase();
    //     console.log(searchtext)
    //     allFoodbox.forEach(food => {
    //         //console.log(food.Name)
    //        let smallfood = food.Name.toLowerCase();
    //        if(smallfood.includes(searchtext)){
    //            food.element.style.display = '';
    //            console.log(smallfood)
    //        }else{
    //            food.element.style.display = 'none';
    //        }
    //     })
    // })
   

// console.log(searchText);