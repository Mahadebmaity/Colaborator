const container = document.getElementById("cardContainer");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeBtn");

// Create card from user input
function createCard() {
    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;
    const image = document.getElementById("image").value;

    if (!name || !role || !image) {
        alert("Please fill all fields");
        return;
    }

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <img src="${image}" alt="">
        <h3>${name}</h3>
        <p>${role}</p>
    `;

    // Click → open modal
    div.addEventListener("click", () => {
        modal.style.display = "flex";
        modalTitle.innerText = name;
        modalDesc.innerText = role;
        modalImg.src = image;
    });

    container.appendChild(div);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("role").value = "";
    document.getElementById("image").value = "";
}

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});