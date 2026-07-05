const form = document.getElementById("noteForm");
const title = document.getElementById("title");
const content = document.getElementById("content");
const notesContainer = document.getElementById("notesContainer");
const search = document.getElementById("search");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editId = null;

displayNotes(notes);

form.addEventListener("submit", function(e){

    e.preventDefault();

    if(editId===null){

        notes.push({
            id:Date.now(),
            title:title.value,
            content:content.value
        });

    }else{

        notes=notes.map(note=>{

            if(note.id===editId){

                return{
                    ...note,
                    title:title.value,
                    content:content.value
                }

            }

            return note;

        });

        editId=null;

    }

    saveNotes();

    form.reset();

});

function displayNotes(data){

    notesContainer.innerHTML="";

    data.forEach(note=>{

        const div=document.createElement("div");

        div.className="note";

        div.innerHTML=`

            <h2>${note.title}</h2>

            <p>${note.content}</p>

            <div class="actions">

                <button class="edit" onclick="editNote(${note.id})">
                    Edit
                </button>

                <button class="delete" onclick="deleteNote(${note.id})">
                    Delete
                </button>

            </div>

        `;

        notesContainer.appendChild(div);

    });

}

function deleteNote(id){

    notes=notes.filter(note=>note.id!==id);

    saveNotes();

}

function editNote(id){

    const note=notes.find(note=>note.id===id);

    title.value=note.title;

    content.value=note.content;

    editId=id;

}

function saveNotes(){

    localStorage.setItem("notes",JSON.stringify(notes));

    displayNotes(notes);

}

search.addEventListener("input",function(){

    const text=this.value.toLowerCase();

    const filtered=notes.filter(note=>

        note.title.toLowerCase().includes(text) ||

        note.content.toLowerCase().includes(text)

    );

    displayNotes(filtered);

});
