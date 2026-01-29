function generateResume() {
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        summary: document.getElementById('summary').value,
        education: document.getElementById('education').value,
        skills: document.getElementById('skills').value,
        experience: document.getElementById('experience').value,
        projects: document.getElementById('projects').value
    };

    if (!data.name || !data.email) {
        alert("Please Fill the Details");
        return;
    }

    document.getElementById('res-name').innerText = data.name;
    document.getElementById('res-email').innerText = data.email;
    document.getElementById('res-phone').innerText = data.phone;
    document.getElementById('res-address').innerText = data.address;
    document.getElementById('res-summary').innerText = data.summary;
    document.getElementById('res-education').innerText = data.education;
    document.getElementById('res-skills').innerText = data.skills;
    document.getElementById('res-experience').innerText = data.experience;
    document.getElementById('res-projects').innerText = data.projects;

    document.getElementById('resume-preview').style.display = 'block';
    document.getElementById('printBtn').style.display = 'block';

    document.getElementById('resume-preview').scrollIntoView({ behavior: 'smooth' });
}

function downloadPDF() {
    // Get the user name from the input field
    const nameInput = document.getElementById('name').value.trim();

    // Save the original document title
    const originalTitle = document.title;

    // Change the title to "User-Name_Resume"
    // Use .replace() to convert spaces into underscores
    if (nameInput) {
        document.title = nameInput.replace(/\s+/g, '_') + "_Resume";
    } else {
        document.title = "My_Resume";
    }

    // Open the browser print dialog
    // The browser will use this dynamic title as the file name
    window.print();

    // After the print dialog closes, restore the original title
    document.title = originalTitle;
}
