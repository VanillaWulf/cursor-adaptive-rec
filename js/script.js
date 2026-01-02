// Chat dialog functionality
const chatButton = document.querySelector('.chat-button');
const chatDialog = document.getElementById('chatDialog');
const cancelButton = document.querySelector('.btn-cancel');
const contactForm = document.querySelector('.contact-form');

// Open chat dialog
chatButton.addEventListener('click', () => {
    chatDialog.showModal();
});

// Close dialog on cancel
cancelButton.addEventListener('click', () => {
    chatDialog.close();
});

// Close dialog on form submit
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        comment: document.getElementById('comment').value
    });
    chatDialog.close();
    // Reset form
    contactForm.reset();
});

// Close dialog when clicking outside
chatDialog.addEventListener('click', (e) => {
    if (e.target === chatDialog) {
        chatDialog.close();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

