// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.links');
    
    if (menuToggle && links) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            links.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !links.contains(e.target)) {
                menuToggle.classList.remove('active');
                links.classList.remove('active');
            }
        });
        
        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                menuToggle.classList.remove('active');
                links.classList.remove('active');
            }
        });
    }
});

// Contact form handling - Send to Telegram
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Yuborilmoqda...';
    submitBtn.disabled = true;
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const message = formData.get('message');
    
    // Validate inputs
    if (!name || !message) {
        alert('❌ Iltimos barcha maydonlarni to\'ldiring.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    try {
        // Create Telegram message with exact format
        const telegramMessage = `Ismi: ${name}\nXabari: ${message}\n\nPortfolyo saytidan`;
        
        // Create Telegram URL for @Nizomjon_dev11
        const telegramUrl = `https://t.me/Nizomjon_dev11?text=${encodeURIComponent(telegramMessage)}`;
        
        // Open Telegram
        window.open(telegramUrl, '_blank');
        
        // Show success message
        alert('✅ Telegram ochildi! Xabaringizni yuboring.');
        
        // Reset form
        this.reset();
        
    } catch (error) {
        console.error('Xatolik:', error);
        alert('❌ Xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.');
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});



// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Add entrance animations
window.addEventListener('load', function() {
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });
});