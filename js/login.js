//helper functions for manipulating the dom
function hideForm(){
    const instructions = document.getElementById('loginInstructions');
    const form = document.getElementById('loginForm');
    form.classList.toggle('hidden');
    instructions.classList.toggle('hidden');
}
function showStatusMessage(message){
    const container = document.getElementById('statusMessage');
    container.classList.toggle('hidden');
    container.innerHTML = message;
}
function clearStatusMessage(){
    const container = document.getElementById('statusMessage');
    container.classList.toggle('hidden');
    container.innerHTML = '';
}

//function to display user profile 
function displayProfile(user){
    try{
        document.getElementById('userProfile').classList.toggle('hidden');
        const img = document.getElementById('profileImage');
        const name = document.getElementById('profileName');
        const email = document.getElementById('profileEmail');
        const message = document.getElementById('funnyMessage');

        img.src=user.image
        name.innerHTML = user.firstName + ' ' + user.lastName;
        email.innerHTML = user.email;
        message.innerHTML = 'Melon Status: No available melons';
    }
    catch(error){
        console.log(error);
        clearStatusMessage();
        showStatusMessage('There was an issue displaying your profile information :(')
    }
}
//function for connecting to the login API
async function loginUser(){
    showStatusMessage('loading...');
    //create the json data to be sent to the api
    const content = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value
    }
    //create the options object for fetch url
    const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
    }
    try{
        const response = await fetch('https://dummyjson.com/auth/login', options);
        const processedResponse = await response.json();
        console.log(response)
        if(processedResponse.accessToken){
            clearStatusMessage();
            showStatusMessage('Login Successful: Welcome to Buri Melon!');
            displayProfile(processedResponse)
        }
        else{
            clearStatusMessage();
            showStatusMessage(processedResponse.message+': check your username and password!');
        }
    }
    catch(error){
        clearStatusMessage();
        showStatusMessage('There was an error connecting to the API :( please reload and try again!');
    }
}
//the actual script that will run

//ensure the document is loaded before running to prevent errors
document.addEventListener('DOMContentLoaded', function(event){
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        hideForm()
        loginUser();
    });
    
})