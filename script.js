document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.links');
    
    if (menuToggle && links) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            links.classList.toggle('active');
        });
        
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !links.contains(e.target)) {
                menuToggle.classList.remove('active');
                links.classList.remove('active');
            }
        });
        
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                menuToggle.classList.remove('active');
                links.classList.remove('active');
            }
        });
    }
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Yuborilmoqda...';
    submitBtn.disabled = true;
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const message = formData.get('message');
    
    if (!name || !message) {
        alert('❌ Iltimos barcha maydonlarni to\'ldiring.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    try {
        const telegramMessage = `Ismi: ${name}\nXabari: ${message}\n\nPortfolio saytidan`;
        
        const telegramUrl = `https://t.me/Pro_hacker_ooo5?text=${encodeURIComponent(telegramMessage)}`;
        
        window.open(telegramUrl, '_blank');
        
        alert('✅ Telegram ochildi! Xabaringizni yuboring.');
        
        this.reset();
        
    } catch (error) {
        console.error('Xatolik:', error);
        alert('❌ Xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

function openLocation() {
    const location = "Toshkent, O'zbekiston";
    
    try {
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
        window.open(mapsUrl, '_blank');
        
        setTimeout(() => {
            alert(`📍 Lokatsiya ochildi!\n\nManzil: ${location}\n\n💡 Agar xarita ochilmasa, qo'lda qidiring.`);
        }, 500);
        
    } catch (error) {
        console.error('Lokatsiya ochishda xatolik:', error);
        
        const fallbackMessage = `Lokatsiya ochilmadi.\n\nManzil: ${location}\n\nXaritada qo'lda qidiring yoki nusxa oling.`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(location).then(() => {
                alert(`📎 Manzil nusxa olindi!\n\nManzil: ${location}`);
            }).catch(() => {
                alert(fallbackMessage);
            });
        } else {
            alert(fallbackMessage);
        }
    }
}

function showModal(title, message, onConfirm, showCancel = true) {
    let modal = document.getElementById('customModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'customModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2 id="modalTitle"></h2>
                    <span class="close">&times;</span>
                </div>
                <div class="modal-body">
                    <p id="modalMessage"></p>
                </div>
                <div class="modal-footer">
                    <button id="modalCancel" class="modal-button btn-cancel">Bekor qilish</button>
                    <button id="modalConfirm" class="modal-button btn-confirm">OK</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('.close').addEventListener('click', () => closeModal());
        modal.querySelector('#modalConfirm').addEventListener('click', () => {
            if (onConfirm) onConfirm();
            closeModal();
        });
        modal.querySelector('#modalCancel').addEventListener('click', () => closeModal());
        
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });
    }
    
    modal.querySelector('#modalTitle').textContent = title;
    modal.querySelector('#modalMessage').textContent = message;
    
    modal.querySelector('#modalCancel').style.display = showCancel ? 'block' : 'none';
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('customModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

window.alert = function(message) {
    let title = "Xabar";
    let msg = message;
    
    if (message.includes('!')) {
        const parts = message.split('!');
        if (parts.length > 1) {
            title = parts[0].replace(/[❌✅📍📎✈️📞📢💡]/g, '').trim();
            msg = parts.slice(1).join('!').trim();
        }
    } else if (message.includes('\n\n')) {
        const parts = message.split('\n\n');
        title = parts[0].replace(/[❌✅📍📎✈️📞📢💡]/g, '').trim();
        msg = parts.slice(1).join('\n\n').trim();
    }
    
    showModal(title, msg, null, false);
};

function openTelegram() {
    const telegramUsername = 'xusan_dev';
    const welcomeMessage = 'Salom! Men sizning portfolio saytingizni ko\'rdim.';
    
    try {
        const telegramUrls = [
            `tg://resolve?domain=${telegramUsername}&text=${encodeURIComponent(welcomeMessage)}`,
            `https://t.me/${telegramUsername}?text=${encodeURIComponent(welcomeMessage)}`,
            `tg://msg?to=${telegramUsername}&text=${encodeURIComponent(welcomeMessage)}`
        ];
        
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isMobile) {
            window.open(telegramUrls[0], '_blank');
            setTimeout(() => {
                window.open(telegramUrls[1], '_blank');
            }, 1000);
        } else {
            window.open(telegramUrls[1], '_blank');
        }
        
        setTimeout(() => {
            alert(`✈️ Telegram ochildi!\n\n💬 Username: @${telegramUsername}\n\n💡 Agar Telegram ochilmasa, qo'lda @${telegramUsername} ni qidiring.`);
        }, 500);
        
    } catch (error) {
        console.error('Telegram ochishda xatolik:', error);
        
        const fallbackMessage = `Telegram ochilmadi.\n\nUsername: @${telegramUsername}\n\nTelegramda qo'lda qidiring yoki nusxa oling.`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(`@${telegramUsername}`).then(() => {
                alert(`📎 Telegram username nusxa olindi!\n\nUsername: @${telegramUsername}`);
            }).catch(() => {
                alert(fallbackMessage);
            });
        } else {
            alert(fallbackMessage);
        }
    }
}

function openTelegramChannel() {
    const telegramChannel = 'dev_channel';
    
    try {
        const telegramUrls = [
            `tg://resolve?domain=${telegramChannel}`,
            `https://t.me/${telegramChannel}`,
            `tg://msg?to=${telegramChannel}`
        ];
        
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isMobile) {
            window.open(telegramUrls[0], '_blank');
            setTimeout(() => {
                window.open(telegramUrls[1], '_blank');
            }, 1000);
        } else {
            window.open(telegramUrls[1], '_blank');
        }
        
        setTimeout(() => {
            alert(`✈️ Telegram kanal ochildi!\n\n📢 Kanal: @${telegramChannel}\n\n💡 Agar Telegram ochilmasa, qo'lda @${telegramChannel} ni qidiring.`);
        }, 500);
        
    } catch (error) {
        console.error('Telegram kanal ochishda xatolik:', error);
        
        const fallbackMessage = `Telegram kanal ochilmadi.\n\nKanal: @${telegramChannel}\n\nTelegramda qo'lda qidiring yoki nusxa oling.`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(`@${telegramChannel}`).then(() => {
                alert(`📎 Telegram kanal nusxa olindi!\n\nKanal: @${telegramChannel}`);
            }).catch(() => {
                alert(fallbackMessage);
            });
        } else {
            alert(fallbackMessage);
        }
    }
}

function openPhone() {
    const phoneNumber = '+998 90 123 45 67';
    
    try {
        const phoneUrls = [
            `tel:${phoneNumber}`,
            `sms:${phoneNumber}`
        ];
        
        window.open(phoneUrls[0], '_blank');
        
        setTimeout(() => {
            alert(`📞 Telefon qo'ng'irog'i ochildi!\n\nRaqam: ${phoneNumber}\n\n💡 Agar telefon ilovasi ochilmasa, qo'lda tering.`);
        }, 500);
        
    } catch (error) {
        console.error('Telefon ochishda xatolik:', error);
        
        const fallbackMessage = `Telefon ochilmadi.\n\nRaqam: ${phoneNumber}\n\nQo'lda tering yoki nusxa oling.`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(phoneNumber).then(() => {
                alert(`📎 Telefon raqami nusxa olindi!\n\nRaqam: ${phoneNumber}`);
            }).catch(() => {
                alert(fallbackMessage);
            });
        } else {
            alert(fallbackMessage);
        }
    }
}

function openEmail() {
    alert("Email ma'lumotlari maxfiylik uchun o'chirildi.");
}
