document.addEventListener('DOMContentLoaded',function(){
            const loginForm = document.querySelector('.login-form');

    function showMessage(message,type){
        // remove any old message
            const oldMessage = document.querySelector('.message');
        if(oldMessage){
            oldMessage.remove();
        }

            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${type}`;
            messageDiv.textContent = message;
            loginForm.parentNode.insertBefore(messageDiv,loginForm);

        setTimeout(() => {
            messageDiv.remove();
        },3000);
        
    }
  
  loginForm.addEventListener('submit',function(event){
    event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const phone = document.getElementById('phone').value;
    // check if there is empty filed

    if(username === "" || password === "" || phone === ""){
        showMessage('Please fill in all fields','error');
        return;
    }
    // Check email
    if(!username.includes('@')){
         showMessage('Please enter a valid email address','error');
         return;
    }
    // Check phone number
    if(phone.length < 11 || phone.length > 11 ){
          showMessage('Please enter a valid phone number','error');
          return;       
    }

    // check if all data are correct
    showMessage('Login Successful! Welcome back!','success');
});

});