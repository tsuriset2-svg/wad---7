function validateForm(){
    var valid=true

    var name=document.getElementById("name").value
    var email=document.getElementById("email").value
    var password=document.getElementById("password").value
    var confirmPassword=document.getElementById("confirmPassword").value
    var mobile=document.getElementById("mobile").value
    var gender=document.querySelector('input[name="gender"]:checked')
    var terms=document.getElementById("terms").checked

    document.getElementById("nameError").innerHTML=""
    document.getElementById("emailError").innerHTML=""
    document.getElementById("passwordError").innerHTML=""
    document.getElementById("confirmPasswordError").innerHTML=""
    document.getElementById("mobileError").innerHTML=""
    document.getElementById("genderError").innerHTML=""
    document.getElementById("termsError").innerHTML=""

    if(name==""){
        document.getElementById("nameError").innerHTML="Name cannot be empty"
        valid=false
    }

    if(email.indexOf("@")==-1 || email.indexOf(".")==-1){
        document.getElementById("emailError").innerHTML="Enter valid email"
        valid=false
    }

    if(password.length<8){
        document.getElementById("passwordError").innerHTML="Minimum 8 characters required"
        valid=false
    }

    if(password!=confirmPassword){
        document.getElementById("confirmPasswordError").innerHTML="Passwords do not match"
        valid=false
    }

    if(mobile.length!=10){
        document.getElementById("mobileError").innerHTML="Enter 10 digit mobile number"
        valid=false
    }

    if(!gender){
        document.getElementById("genderError").innerHTML="Select gender"
        valid=false
    }

    if(!terms){
        document.getElementById("termsError").innerHTML="Accept terms and conditions"
        valid=false
    }

    if(valid){
        alert("Registration Successful")
    }

    return valid
}
