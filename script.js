function checkStatus() {
    let id = document.getElementById("ticketID").value.trim();
    let result = document.getElementById("statusResult");

    if (id === "") {
        result.innerHTML = "Please enter your Ticket ID.";
        return;
    }

    // Temporary fake response (admin will update manually later)
    result.innerHTML = 
        "Your complaint (ID: " + id + ") is currently being reviewed by the NACOS excos.";
}