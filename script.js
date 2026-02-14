document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let successMsg = document.getElementById("successMsg");

    if(name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    successMsg.textContent = "Message sent successfully!";
    successMsg.style.color = "green";

    this.reset();
});


function openModal(modalId, caption) {
    let modal = document.getElementById(modalId);
    modal.style.display = "flex";
    modal.classList.add("show");
    let message = modal.querySelector(".caption");
    message.innerText = caption;
}

function closeModal(modalId) {
    let modal = document.getElementById(modalId);
    modal.classList.remove("show");
    setTimeout(function () {
        modal.style.display = "none";
        modal.querySelector(".caption").innerText = "";
    }, 300);
}


function openModal(modalId, caption) {
    let modal = document.getElementById(modalId);
    modal.style.display = "flex";
    modal.classList.add("show");
    let message = modal.querySelector(".caption");
    message.innerText = caption;
}

function closeModal(modalId) {
    let modal = document.getElementById(modalId);
    modal.classList.remove("show");
    setTimeout(function () {
        modal.style.display = "none";
        modal.querySelector(".caption").innerText = "";
    }, 300);
}


function openModal(modalId, caption) {
    let modal = document.getElementById(modalId);
    modal.style.display = "flex";
    modal.classList.add("show");
    let message = modal.querySelector(".caption");
    message.innerText = caption;
}

function closeModal(modalId) {
    let modal = document.getElementById(modalId);
    modal.classList.remove("show");
    setTimeout(function () {
        modal.style.display = "none";
        modal.querySelector(".caption").innerText = "";
    }, 300);
}


function openModal(modalId, caption) {
    let modal = document.getElementById(modalId);
    modal.style.display = "flex";
    modal.classList.add("show");
    let message = modal.querySelector(".caption");
    message.innerText = caption;
}

function closeModal(modalId) {
    let modal = document.getElementById(modalId);
    modal.classList.remove("show");
    setTimeout(function () {
        modal.style.display = "none";
        modal.querySelector(".caption").innerText = "";
    }, 300);
}


function openModal(modalId, caption) {
    let modal = document.getElementById(modalId);
    modal.style.display = "flex";
    modal.classList.add("show");
    let message = modal.querySelector(".caption");
    message.innerText = caption;
}

function closeModal(modalId) {
    let modal = document.getElementById(modalId);
    modal.classList.remove("show");
    setTimeout(function () {
        modal.style.display = "none";
        modal.querySelector(".caption").innerText = "";
    }, 300);
}