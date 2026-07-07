 // Configuration: One URL for both functions




    const SCRIPT_URL = 'https://www.gladlightdelmore.co.zw';

async function handleSubscribe() {
    const email = document.getElementById('subEmail');
    if (!email.value.includes('@')) return alert("Enter a valid email");

    document.getElementById('subBtnText').innerText = "Joining...";
    await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({ 'type': 'subscribe', 'email': email.value })
    });
    
    document.getElementById('subResponse').innerText = "Successfully joined!";
    document.getElementById('subResponse').className = "text-xs text-center text-yellow-400 block mt-2";
    document.getElementById('subBtnText').innerText = "SUBSCRIBE NOW";
    email.value = "";
}

async function handleFeedback() {
    const name = document.getElementById('feedbackName');
    const email = document.getElementById('feedbackEmail');
    const msg = document.getElementById('feedbackText');

    if (!name.value || !email.value.includes('@') || !msg.value) return alert("Please fill all fields");

    document.getElementById('btnText').innerText = "Sending...";
    await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({ 
            'type': 'feedback', 
            'name': name.value, 
            'email': email.value, 
            'message': msg.value 
        })
    });

    document.getElementById('responseMsg').innerText = "Sent to our team!";
    document.getElementById('responseMsg').className = "text-xs text-center text-green-400 block mt-2";
    document.getElementById('btnText').innerText = "Submit Feedback";
    name.value = ""; email.value = ""; msg.value = "";
}
    

    // 3. Set Current Year
    document.getElementById('displayYear').textContent = new Date().getFullYear();

   

        document.addEventListener('DOMContentLoaded', () => {
            // Toggle mobile menu visibility
            const menuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            menuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            // Set current year in footer
            document.getElementById('current-year').textContent = new Date().getFullYear();
        });

   