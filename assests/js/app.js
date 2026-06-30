const cl = console.log;
const inputform = document.getElementById('inputform')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const addpost = document.getElementById('addpost')
const updatepost = document.getElementById('updatepost')
const spinner = document.getElementById('spinner')

let postArr =[]

let Base_url ='https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app'



function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function getconfirmation(msg){
    return  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    })
}

function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

async function fetchposts (){
    try{
    spinner.classList.remove('d-none')
    let post_url = `${Base_url}/posts.json`

    let config_obj ={
        method : "GET",
        body  : null, 
        headers : {
            "Content-Type" : "Application/json",
            Auth : "Token"
        }
    }

    let res = await fetch(post_url,config_obj)
    if(res.ok){
        let data = await res.json()
        for (const key in data) {
           postArr.unshift({...data[key],id:key})

           createCards(postArr)
        }
    }



    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }

}

fetchposts()


function createCards(arr){
    let result = ``
    arr.forEach(ele => {
        result+=`<div class="col-md-4 my-4" id="${ele.id}">
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">
							<h2>${ele.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<i role="button" class="fa-solid fa-pen-to-square fa-2x text-success" onclick="OnEdit(this)"></i>
							<i role="button" class="fa-regular fa-trash-can fa-2x text-danger" onclick="Onremove(this)"></i>
						</div>
					</div>
				</div>`
    });

    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.innerHTML = result

    tooltip()
}

async function onsubmithandl(ele) {
   try{
    spinner.classList.remove('d-none')
     ele.preventDefault()
        let newpost ={
            title:title.value,
            body:body.value,
            userId:userId.value,
        }

        let post_url = `${Base_url}/posts.json`
        let config_obj ={
            method : "POST",
            body : JSON.stringify(newpost),
            headers :{
                "Content-Type" : "Application/json",
                Auth :"Token"
            }
        }

        let res = await fetch(post_url,config_obj)
        if(res.ok){
            let data = await res.json()
            newpost.id= data.name

            createNewCard(newpost)
        }


   }
   catch(er){
    snackbar(er,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
    
}

function createNewCard(res){
    let div = document.createElement('div')
    div.className = `col-md-4 my-4`
    div.id = res.id
    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.title}">
							<h2>${res.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">${res.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<i role="button" class="fa-solid fa-pen-to-square fa-2x text-success" onclick="OnEdit(this)"></i>
							<i role="button" class="fa-regular fa-trash-can fa-2x text-danger" onclick="Onremove(this)"></i>
						</div>
					</div>`

    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.prepend(div)
    inputform.reset()
    tooltip()
    snackbar(`The Post With Id ${res.id} is Added Successfully`,'success')
}

async function OnEdit(ele) {
   try{
        spinner.classList.remove('d-none')
        let EditId = ele.closest('.col-md-4').id
        localStorage.setItem('EditId',EditId)

        let editUrl = `${Base_url}/posts/${EditId}.json`

        let config_obj = {
            method : "GET",
            body : null,
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res = await fetch(editUrl,config_obj)
        if(res.ok){
            let data = await res.json()

            fetchdata(data)
        }


   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
}

function fetchdata(res){
    title.value =res.title
    userId.value =res.userId
    body.value =res.body

    addpost.classList.add('d-none')
    updatepost.classList.remove('d-none')

    inputform.scrollIntoView({
        behavior :"smooth",
        block :"start"
    })

}
async function onupdatehandl(){
    try{
        spinner.classList.remove('d-none')
        let updateId = localStorage.getItem('EditId')

        let updateObj ={
            title:title.value,
            body:body.value,
            userId:userId.value,
            id : updateId
        }

        let updateUrl = `${Base_url}/posts/${updateId}.json`

        let config_obj ={
            method : "PUT",
            body : JSON.stringify(updateObj),
            headers : {
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res = await fetch(updateUrl,config_obj)

        if(res.ok){
            let data = await res.json()

            updateOnUI(data)
        }


    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }
}

function updateOnUI(ele){
    let div = document.getElementById(ele.id)
    div.innerHTML =`<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">
							<h2>${ele.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<i role="button" class="fa-solid fa-pen-to-square fa-2x text-success" onclick="OnEdit(this)"></i>
							<i role="button" class="fa-regular fa-trash-can fa-2x text-danger" onclick="Onremove(this)"></i>
						</div>
					</div>`


    inputform.reset()
    addpost.classList.remove('d-none')
    updatepost.classList.add('d-none')

    tooltip()

    div.scrollIntoView({
        behavior :"smooth",
        block :"center"
    })

    div.classList.add('highlight')

    setTimeout(() => {
        div.classList.remove('highlight')
    }, 4000);
    
}

async function Onremove(ele) {
   try{
     let removeId = ele.closest('.col-md-4').id
     let confirm = await getconfirmation(`Are You Sure You Want To Remove Post With Id ${removeId}?`)
     if(confirm.isConfirmed){
        spinner.classList.remove('d-none')
        let removeURL = `${Base_url}/posts/${removeId}.json`

        let config_obj ={
            method : "DELETE",
            body : null,
            headers: {
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res = await fetch(removeURL,config_obj)
        if(res.ok){
            let data = await res.json()

            document.getElementById(removeId).remove()
            snackbar(`The Post With Id ${removeId} Is Removed!!`,'success')

        }
     }

   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
}




inputform.addEventListener('submit',onsubmithandl)
updatepost.addEventListener('click',onupdatehandl)