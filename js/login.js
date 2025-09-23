
//first create a function/event handler for login
// make it run when the form submits
//that function may or may not need to stop the form from reloading the page
//then the function needs to get the data from the form
//that data should then be sent through fetch in an await/async to the api
//based on that response i need to check if the user is an actual user or not
//if they are then i need to hide the login form,
// and display their profile, so I have to get their information
//otherwise some kind of error needs to be displayed instead
//so there should be some kind of div with a hidden class on the screen
//then i can get that div by id and set the innerhtml to what i want

//helper functions for manipulating the dom
function hideForm(){
    const instructions = document.getElementById('loginInstructions')
    const form = document.getElementById('loginForm')
    form.classList.toggle('hidden')
    instructions.classList.toggle('hidden')
}
function showLoadingMessage(){
    const container = document.getElementById('statusMessage')
    container.classList.toggle('hidden')
    container.innerHTML = 'loading...'
}

//function for authentication/fetching from the API
async function authenticateUser(email, password){
    showLoadingMessage()
    try{

    }
    catch(error){

    }
}
//the actual script that will run

//ensure the document is loaded before running to prevent errors
document.addEventListener('DOMContentLoaded', function(event){
    hideForm()
    showLoadingMessage()
})