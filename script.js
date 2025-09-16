// script.js

// Toggle navigation menu visibility
function toggleMenu() {
    const nav = document.querySelector('nav[aria-label="Main Navigation"] ul');
    nav.classList.toggle('show');
}

// Create hamburger icon and add to header
const hamburger = document.createElement('button');
hamburger.setAttribute('aria-label', 'Toggle navigation menu');
hamburger.setAttribute('id', 'hamburger');
hamburger.innerHTML = '&#9776;';
hamburger.style.fontSize = '2rem';
hamburger.style.background = 'none';
hamburger.style.border = 'none';
hamburger.style.cursor = 'pointer';
hamburger.style.display = 'none';

document.querySelector('header').prepend(hamburger);

// Show hamburger on small screens
function handleResize() {
    const nav = document.querySelector('nav[aria-label="Main Navigation"] ul');
    if (window.innerWidth <= 768) {
        hamburger.style.display = 'block';
        nav.classList.remove('show');
        nav.style.display = 'none';
    } else {
        hamburger.style.display = 'none';
        nav.style.display = 'flex';
    }
}
window.addEventListener('resize', handleResize);
window.addEventListener('DOMContentLoaded', handleResize);

hamburger.addEventListener('click', () => {
    toggleMenu();
    const nav = document.querySelector('nav[aria-label="Main Navigation"] ul');
    nav.style.display = nav.classList.contains('show') ? 'block' : 'none';
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav[aria-label="Main Navigation"] a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        // Hide menu after click on mobile
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('nav[aria-label="Main Navigation"] ul');
            nav.classList.remove('show');
            nav.style.display = 'none';
        }
    });
});


// Project filter feature
function filterProjects(category) {
    const articles = document.querySelectorAll('#projects article');
    articles.forEach(article => {
        if (category === 'all' || article.dataset.category === category) {
            article.style.display = '';
        } else {
            article.style.display = 'none';
        }
    });
}

// Example categories (add data-category to each article)
document.querySelectorAll('#projects article').forEach((article, idx) => {
    const categories = ['web', 'app', 'design'];
    article.dataset.category = categories[idx % categories.length];
});

// Create filter buttons
const filterContainer = document.createElement('div');
filterContainer.id = 'project-filters';
['all', 'web', 'app', 'design'].forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.onclick = () => filterProjects(cat);
    filterContainer.appendChild(btn);
});
document.getElementById('projects').prepend(filterContainer);

// Lightbox effect for project images
const lightbox = document.createElement('div');
lightbox.id = 'lightbox-modal';
lightbox.style.display = 'none';
lightbox.style.position = 'fixed';
lightbox.style.top = '0';
lightbox.style.left = '0';
lightbox.style.width = '100vw';
lightbox.style.height = '100vh';
lightbox.style.background = 'rgba(0,0,0,0.8)';
lightbox.style.justifyContent = 'center';
lightbox.style.alignItems = 'center';
lightbox.style.zIndex = '1000';
lightbox.innerHTML = `
    <span id="lightbox-close" style="position:absolute;top:20px;right:40px;font-size:2rem;color:#fff;cursor:pointer;">&times;</span>
    <img id="lightbox-img" src="" alt="Project Image" style="max-width:90vw;max-height:80vh;border-radius:8px;">
`;
document.body.appendChild(lightbox);

document.querySelectorAll('#projects img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function () {
        document.getElementById('lightbox-img').src = this.src;
        lightbox.style.display = 'flex';
    });
});

document.getElementById('lightbox-close').onclick = function () {
    lightbox.style.display = 'none';
};
lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) lightbox.style.display = 'none';
});

/* Add CSS styles for the filter buttons */
const style = document.createElement('style');
style.textContent = `
#project-filters {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
}
#project-filters button {
    padding: 0.5rem 1.2rem;
    border: none;
    background: #0078d4;
    color: #fff;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;
}
#project-filters button:hover, #project-filters button:focus {
    background: #005fa3;
    outline: none;
}
`;
document.head.appendChild(style);


document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('#contact form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Create feedback elements
    function createFeedback(input) {
        let feedback = input.parentNode.querySelector('.feedback');
        if (!feedback) {
            feedback = document.createElement('span');
            feedback.className = 'feedback';
            feedback.style.color = 'red';
            feedback.style.fontSize = '0.9em';
            input.parentNode.appendChild(feedback);
        }
        return feedback;
    }

    function validateName() {
        const feedback = createFeedback(nameInput);
        if (nameInput.value.trim() === '') {
            feedback.textContent = 'Name is required.';
            return false;
        }
        feedback.textContent = '';
        return true;
    }

    function validateEmail() {
        const feedback = createFeedback(emailInput);
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            feedback.textContent = 'Email is required.';
            return false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            feedback.textContent = 'Please enter a valid email address.';
            return false;
        }
        feedback.textContent = '';
        return true;
    }

    function validateMessage() {
        const feedback = createFeedback(messageInput);
        if (messageInput.value.trim() === '') {
            feedback.textContent = 'Message is required.';
            return false;
        }
        feedback.textContent = '';
        return true;
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', function (e) {
        const validName = validateName();
        const validEmail = validateEmail();
        const validMessage = validateMessage();

        if (!(validName && validEmail && validMessage)) {
            e.preventDefault();
        } else {
            e.preventDefault();
            // Show success message
            form.reset();
            document.querySelectorAll('.feedback').forEach(fb => fb.textContent = '');
            alert('Thank you for your message!');
        }
    });
});