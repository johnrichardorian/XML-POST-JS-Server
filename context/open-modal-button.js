// JavaScript for the modal functionality
var openModalBtn = document.getElementById("openModalBtn");
var closeModalBtn = document.getElementById("closeModalBtn");
var modal = document.getElementById("myModal");
var modalContent = document.getElementById("modalContent");

openModalBtn.addEventListener("click", function() {
    modal.style.display = "block";

    // Load content from another HTML file
    fetch("../features/modal/modal-add-data.html")
        .then(response => response.text())
        .then(data => {
            modalContent.innerHTML = data;
        })
        .catch(error => {
            console.error("Error loading modal content: " + error);
        });
});


window.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
