// Escape text before inserting it with innerHTML, so user-entered data is shown as text, not run as HTML/JS.
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))

const logout = async () => {
    console.log("logging out")
    const res = await fetch('/pharma/logout')
    console.log(res)
    if (res.error) {
        console.log("logout error")
    } else if (res.status == 200) {
        window.location.href = res.url
    }
}


const handleUserPrescription = async (event) => {
    event.preventDefault();
    const phoneNumberForm = document.getElementById("phone-number-form")
    const formData = new FormData(phoneNumberForm);
    const response = await fetch("/pharma/getPrescriptions", {
        method: "POST",
        body: JSON.stringify({
            phoneNumber: formData.get("phonenumber")
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    const jsObj = await response.json()
    console.log(jsObj)
    if (!response.ok) {
        document.getElementById("user-prescriptions").textContent = jsObj.error || "Could not look up prescriptions"
        return
    }
    if (jsObj.length === 0) {
        document.getElementById("user-prescriptions").textContent = "No prescriptions found for this patient"
        return
    }
    prescriptionHTML = ""
    jsObj.forEach(ele => {
        prescriptionHTML += `
            <div class="flex items-center rounded-3xl bg-white mb-4 drop-shadow-lg mx-4 p-4 min-w-64">
                ${escapeHTML(ele['date'])}  
                -
                ${escapeHTML(ele['prescription'])}
                <br>
            </div>
        `
    })
    document.getElementById("user-prescriptions").innerHTML = prescriptionHTML
}

