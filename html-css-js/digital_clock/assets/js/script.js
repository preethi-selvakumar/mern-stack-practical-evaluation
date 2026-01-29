function startClock() {
    const clockElement = document.getElementById('time');
    const ampmElement = document.getElementById('ampm');
    const dateElement = document.getElementById('date');

    // Function to update time
    function update() {
        const now = new Date();

        // Get current time units
        let h = now.getHours();
        let m = now.getMinutes();
        let s = now.getSeconds();
        let ampm = h >= 12 ? "PM" : "AM";

        // Convert to 12-hour format
        if (h > 12) {
            h = h - 12;
        }
        if (h == 0) {
            h = 12;
        }

        // Add leading zeros (01, 02 etc)
        h = (h < 10) ? "0" + h : h;
        m = (m < 10) ? "0" + m : m;
        s = (s < 10) ? "0" + s : s;

        // Update UI
        clockElement.innerHTML = h + ":" + m + ":" + s;
        ampmElement.innerHTML = ampm;

        // Update Date
        const dateOptions = { day: 'numeric', month: 'short', year: 'numeric' };
        dateElement.innerHTML = now.toLocaleDateString('en-US', dateOptions);
    }

    // Set interval to run every 1 second
    setInterval(update, 1000);

    // Initial call to avoid 1s delay
    update();
}

// Start the function
startClock();