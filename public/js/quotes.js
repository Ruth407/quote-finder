// Close modal button
document.querySelector("#closeModal").addEventListener("click", () => {
    document.querySelector("#authorModal").close();
});

// Add click listeners to all author name links
let authorLinks = document.querySelectorAll(".authorNames");
for (let i of authorLinks) {
    i.addEventListener("click", displayAuthorInfo);
}

// Fetch author info + open modal
async function displayAuthorInfo(event) {
    event.preventDefault(); // prevents page jump

    let authorId = this.getAttribute("authorId");

    let url = "/api/author/" + authorId;
    let response = await fetch(url);
    let data = await response.json();

    // Fill modal with author info
    document.querySelector("#authorName").textContent =
        data[0].firstName + " " + data[0].lastName;

    document.querySelector("#authorPicture").src = data[0].portrait;

    document.querySelector("#authorDob").textContent = data[0].dob?.substring(0,10);
    document.querySelector("#authorDod").textContent = data[0].dod?.substring(0,10);
    document.querySelector("#authorSex").textContent = data[0].sex;
    document.querySelector("#authorProfession").textContent = data[0].profession;
    document.querySelector("#authorCountry").textContent = data[0].country;
    document.querySelector("#authorBio").textContent = data[0].biography;

    // Show modal
    document.querySelector("#authorModal").showModal();
}