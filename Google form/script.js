document.getElementById("myForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    alert("Form Submitted Successfully!\n\nName: " + name + "\nEmail: " + email);

    this.reset();

});