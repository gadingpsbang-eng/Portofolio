const chatToggle = document.getElementById('chatToggle');
const chatWidget = document.getElementById('chatbotWidget');
const chatClose = document.getElementById('chatClose');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatbotBody = document.getElementById('chatbotBody');

function addMessage(text, sender) {
    const message = document.createElement('div');
    message.className = `message ${sender}`;
    message.textContent = text;
    chatbotBody.appendChild(message);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function getReply(text) {
    const msg = text.toLowerCase();

    if (msg.includes('skill') || msg.includes('keahlian') || msg.includes('apa yang bisa kamu kerjakan')) {
        return 'Saya memiliki keahlian di HTML, CSS, JavaScript, PHP, MySQL, Python, Node.js, UI/UX, serta dasar networking dan security.';
    }

    if (msg.includes('layanan') || msg.includes('jasa') || msg.includes('bisa bantu')) {
        return 'Saya bisa membantu membuat desain website, mengembangkan website responsif, membangun sistem sederhana, dan membantu kebutuhan digital seperti jaringan, Linux, serta keamanan.';
    }

    if (msg.includes('project') || msg.includes('proyek') || msg.includes('karya')) {
        return 'Saya pernah membuat website company profile dan sistem informasi sederhana berbasis PHP & MySQL, serta fokus pada tampilan yang modern dan fungsional.';
    }

    if (msg.includes('kontak') || msg.includes('hubungi') || msg.includes('email')) {
        return 'Anda bisa menghubungi saya melalui email gadingpramudya@gmail.com.';
    }

    if (msg.includes('instagram') || msg.includes('ig')) {
        return 'Silakan kunjungi Instagram saya: https://instagram.com';
    }

    if (msg.includes('whatsapp') || msg.includes('wa') || msg.includes('082249855037')) {
        return 'Silakan hubungi WhatsApp saya: https://wa.me/082249855037';
    }

    if (msg.includes('siapa') || msg.includes('nama') || msg.includes('audy') || msg.includes('gading') || msg.includes('pramudya')) {
        return 'Saya Audy Gading Pramudya, seorang web developer yang fokus pada website modern, desain UI/UX, dan solusi digital.';
    }

    if (msg.includes('halo') || msg.includes('hai') || msg.includes('hello')) {
        return 'Halo! Saya siap membantu menjawab tentang diri saya, skill, layanan, atau proyek yang saya kerjakan.';
    }

    return 'Saya belum memahami pertanyaan itu. Coba tanyakan tentang skill, layanan, proyek, atau kontak saya.';
}

function sendMessage(value = chatInput.value.trim()) {
    if (!value) return;

    addMessage(value, 'user');
    chatInput.value = '';
    setTimeout(() => {
        addMessage(getReply(value), 'bot');
    }, 500);
}

chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('show');
    if (chatWidget.classList.contains('show')) {
        chatInput.focus();
    }
});

chatClose.addEventListener('click', () => {
    chatWidget.classList.remove('show');
});

sendBtn.addEventListener('click', () => sendMessage());

document.querySelectorAll('.quick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        sendMessage(btn.dataset.question);
    });
});

chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        sendMessage();
    }
});

const navbar = document.querySelector('.animated-navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('shrink');
    } else {
        navbar.classList.remove('shrink');
    }
});
