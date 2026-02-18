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

    let emailPattern=/^[a-z0-9.]{2,20}@[a-z]{2,20}.[a-z]{1,20}$/;
    let passwordPattern=/^(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[\W]).{8,16}$/
    if(!emailPattern.test(email))
{
        alert("Invalid email Pattern");
        return;
    }
    if(!passwordPattern.test(password)){
        alert("invalid password, must be atleast 8-16 characters ");
        return;
    }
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

    let namepattern=/^[a-zA-Z]{3,50}$/;
    let numberPattern=/^[6789][0-9]{9}$/
    let emailPattern=/^[a-z0-9.]{3,20}@[a-z]{2,20}.[a-z]{2,10}$/
    let passwordPattern=/^(?=.*[A-z])(?=.*[a-z])(?=.*[0-9])(?=.*[\W]).{8,16}$/

    if(!namepattern.test(name)){
        alert("Invalid Name format");
        return;
    }

    if(!numberPattern.test(number)){
        alert("Invalid Number format");
        return;
    }

     if(!emailPattern.test(email))
{
        alert("Invalid email Pattern");
        return;
    }
    if(!passwordPattern.test(password)){
        alert("invalid password, must be atleast 8-16 characters ");
        return;
    }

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
