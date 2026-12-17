 const>button = document.getElementById('sendButton');
 button.addEventListener('click', function() {
        const phoneNumber = document.getElementById('phoneNumber').value;
        const message = document.getElementById('message').value;

function sendSMS(phoneNumber, message) {
    // Replace with your SMS API endpoint and parameters
    const apiEndpoint = 'https
    button.disabled = true; // Disable the button to prevent multiple clicks
    fetch(apiEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phoneNumber, message })
    })
    .then(response => response.json())
    .then(data => {
        console.log('SMS sent successfully:', data);
        button.disabled = false; // Re-enable the button after sending

    }
    function createDomelement(){
        button.addEventListener('save', ()=>{
            button.addEventListener('click', ()=>{
                console.lo
        } {
    }


