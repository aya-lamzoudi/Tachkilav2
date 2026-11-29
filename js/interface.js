//interface functions


// -affichage de popup
export function togglepopup() {
    document.querySelector("#popup").classList.toggle("hidden");
}

// -affichage de editpopup

export function updatepopup() {
    console.log("edit test");
    document.querySelector("#update").classList.toggle("hidden");
}



export function showsuccess(message) {
    const success = document.querySelector("#success-msg");
    const text = document.querySelector("#success-text");

    text.innerText = message;
    success.classList.remove("hidden");

    setTimeout(() => {
        success.classList.add("hidden");
    }, 4000);
}



export function showError(message) {
    const error = document.querySelector("#error-msg");
    const text = document.querySelector("#error-text");

    text.innerText = message;
    error.classList.remove("hidden");

    setTimeout(() => {
        error.classList.add("hidden");
    }, 4000);
}