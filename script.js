function showRegister(){
    let allForms = document.forms;
    allForms.loginForm.style.display = "none";
    allForms.registerForm.style.display = "block";
}

function showLogin(){
    let allForms = document.forms;
    allForms.loginForm.style.display = "block";
    allForms.registerForm.style.display = "none";
}

function login(e){
    e.preventDefault();

    let allForms = document.forms;
    let myForm = allForms.loginForm;

    let emailElem = myForm.email;
    let passwordElem = myForm.password;

    let email = emailElem.value;
    let password = passwordElem.value;

    if(email=="" || password==""){
        alert("Please fill the details");
        return;
    }

    alert("Login success!!!");
    console.log("Login Data:", email, password);

    emailElem.value="";
    passwordElem.value="";
}

function reg(e){
    e.preventDefault();

    let allForms = document.forms;
    let myForm = allForms.registerForm;

    let nameElem = myForm.name;
    let numberElem = myForm.number;
    let emailElem = myForm.email;
    let passwordElem = myForm.password;
    let confirmPasswordElem = myForm.confirmPassword;

    let name = nameElem.value;
    let number = numberElem.value;
    let email = emailElem.value;
    let password = passwordElem.value;
    let confirmPassword = confirmPasswordElem.value;  

    if(name=="" || number=="" || email=="" || password=="" || confirmPassword==""){
        alert("Please fill all the details");
        return;
    }

    if(password != confirmPassword){
        alert("Password is not matching");
        return;
    }

    alert("Registration Successful");
    console.log("Registration Details:", name, number, email, password);

    nameElem.value="";
    numberElem.value="";
    emailElem.value="";
    passwordElem.value="";
    confirmPasswordElem.value="";

    showLogin();
}
