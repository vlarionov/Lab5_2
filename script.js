// obtain DOM elements
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const confirmPasswordError = document.getElementById('confirmPasswordError');

const emailInput = document.getElementById('email');
const usernameInput = document.getElementById('username')

const form = document.querySelector('form');

let username ='';


// check local storage
const storedUsername = localStorage.getItem('username')
//console.log("starting program")
if (storedUsername) {

	username = JSON.parse(storedUsername);
    usernameInput.value = username;
}


// username validity
usernameInput.addEventListener('keyup', function(event) {
    
    console.log(usernameInput.validity.valid);
    
    if (usernameInput.validity.tooShort) {
        usernameInput.setCustomValidity('Username must be at least 3 characters long');
        
    } else {
        // reset any error messages
        usernameInput.setCustomValidity('');
    }
    
    
    // display the error message
    usernameInput.reportValidity();
    
});

// email validity
emailInput.addEventListener('keyup', function(event) {
    
    console.log(emailInput.validity.valid);
    //console.log(`type mismatch: ` + emailInput.validity.typeMismatch);
    //console.log(`pattern mismatch: ` + emailInput.validity.patternMismatch);
    
    if (emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity('Not a valid Email!');
        
    } else if (emailInput.validity.patternMismatch) {
        emailInput.setCustomValidity('Please enter a valid email address, for example, name@example.com.');
        
    } else {
        // reset any error messages
        emailInput.setCustomValidity('');
    }
    
    
    // display the error message
    emailInput.reportValidity();
    
});


// check if passwords match
passwordInput.addEventListener('keyup', checkPasswords);
confirmPasswordInput.addEventListener('keyup', checkPasswords);

function checkPasswords() {
        if (passwordInput.value === confirmPasswordInput.value && confirmPasswordInput.value !== '') {
            confirmPasswordError.textContent = 'Passwords Match!';
            confirmPasswordError.style.color = 'green';
            // Optionally, enable a submit button here
        } else if (confirmPasswordInput.value !== '') {
            confirmPasswordError.textContent = 'Passwords Do Not Match!';
            confirmPasswordError.style.color = 'red';
            // Optionally, disable a submit button here
        } else {
            confirmPasswordError.textContent = ''; // Clear message if confirm field is empty
        }
    }


form.addEventListener('submit', function(event) {
    event.preventDefault(); // <--- always call this first
    
    // check validity of each field
    if(!usernameInput.validity.valid) {
        alert("Username is invalid!")
    } else if (!emailInput.validity.valid) {
        alert("Email is invalid!")
    } else if (!passwordInput.validity.valid) {
        alert("Password is invalid!")
    } else if(!(passwordInput.value === confirmPasswordInput.value)) {
        alert("Passwords do not match!")
    } else {
        alert("Username has been registered")
        // save username to local storage
        username = usernameInput.value;
        localStorage.setItem("username", JSON.stringify(username));
    }

    // console.log(`Sending data to backend...`, data);
    // form.reset(); 
    
})