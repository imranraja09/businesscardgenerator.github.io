// Update card preview based on form input
function updateCard() {
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const title = document.getElementById('title').value || 'Job Title';
    const company = document.getElementById('company').value || 'Company Name';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '+1 (555) 123-4567';
    const website = document.getElementById('website').value || 'www.example.com';
    const address = document.getElementById('address').value || 'Address';
    const bgColor = document.getElementById('bgColor').value;
    const textColor = document.getElementById('textColor').value;
    const accentColor = document.getElementById('accentColor').value;

    // Update text content
    document.getElementById('cardName').textContent = fullName;
    document.getElementById('cardTitle').textContent = title;
    document.getElementById('cardCompany').textContent = company;
    document.getElementById('cardEmail').textContent = email;
    document.getElementById('cardPhone').textContent = phone;
    document.getElementById('cardWebsite').textContent = website;
    document.getElementById('cardAddress').textContent = address;

    // Update card styles
    const card = document.getElementById('businessCard');
    card.style.background = `linear-gradient(135deg, ${bgColor} 0%, ${adjustBrightness(bgColor, -30)} 100%)`;

    document.querySelector('.card-left').style.background = accentColor;
    document.querySelector('.accent-bar').style.background = `linear-gradient(180deg, ${accentColor} 0%, ${adjustBrightness(accentColor, -20)} 100%)`;

    document.querySelector('.card-title').style.color = accentColor;
    
    const cardRight = document.querySelector('.card-right');
    cardRight.style.color = textColor;
    
    document.querySelectorAll('.card-contact p').forEach(p => {
        p.style.color = textColor;
    });
    
    document.querySelector('.card-divider').style.borderColor = `${textColor}33`;
}

// Adjust brightness of color
function adjustBrightness(color, amount) {
    const usePound = color[0] === '#';
    const col = usePound ? color.slice(1) : color;
    const num = parseInt(col, 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, (num >> 8 & 0x00FF) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return (usePound ? '#' : '') + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Apply predefined templates
function applyTemplate(template) {
    const templates = {
        corporate: {
            bgColor: '#1e3a8a',
            textColor: '#ffffff',
            accentColor: '#3b82f6'
        },
        modern: {
            bgColor: '#0f172a',
            textColor: '#f1f5f9',
            accentColor: '#8b5cf6'
        },
        creative: {
            bgColor: '#7c2d12',
            textColor: '#fef3c7',
            accentColor: '#f97316'
        },
        minimal: {
            bgColor: '#1e293b',
            textColor: '#e2e8f0',
            accentColor: '#64748b'
        }
    };

    const selectedTemplate = templates[template];
    if (selectedTemplate) {
        document.getElementById('bgColor').value = selectedTemplate.bgColor;
        document.getElementById('textColor').value = selectedTemplate.textColor;
        document.getElementById('accentColor').value = selectedTemplate.accentColor;
        updateCard();
    }
}

// Download card as PNG image
function downloadCard() {
    const card = document.getElementById('businessCard');
    const fullName = document.getElementById('fullName').value.replace(/[^a-zA-Z0-9]/g, '_') || 'business_card';

    // Import html2canvas dynamically
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    
    script.onload = function() {
        html2canvas(card, {
            backgroundColor: null,
            scale: 2,
            logging: false,
            useCORS: true
        }).then(canvas => {
            // Create download link
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `${fullName}_business_card.png`;
            link.click();
            
            showNotification('Card downloaded successfully!');
        }).catch(error => {
            console.error('Error generating image:', error);
            showNotification('Error downloading card. Please try again.', 'error');
        });
    };

    script.onerror = function() {
        // Fallback: Try to download as PDF
        downloadCardAsPDF();
    };

    document.head.appendChild(script);
}

// Fallback: Download as PDF
function downloadCardAsPDF() {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    
    script.onload = function() {
        const card = document.getElementById('businessCard');
        const fullName = document.getElementById('fullName').value.replace(/[^a-zA-Z0-9]/g, '_') || 'business_card';

        const element = card.cloneNode(true);
        
        const opt = {
            margin: 5,
            filename: `${fullName}_business_card.pdf`,
            image: { type: 'png', quality: 0.98 },
            html2canvas: { scale: 2, logging: false, useCORS: true },
            jsPDF: { orientation: 'landscape', unit: 'mm', format: [90, 50] }
        };

        html2pdf().set(opt).from(element).save();
        showNotification('Card downloaded as PDF!');
    };

    document.head.appendChild(script);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(30px);
        }
    }
`;
document.head.appendChild(style);

// Real-time preview update
document.getElementById('fullName').addEventListener('input', updateCard);
document.getElementById('title').addEventListener('input', updateCard);
document.getElementById('company').addEventListener('input', updateCard);
document.getElementById('email').addEventListener('input', updateCard);
document.getElementById('phone').addEventListener('input', updateCard);
document.getElementById('website').addEventListener('input', updateCard);
document.getElementById('address').addEventListener('input', updateCard);
document.getElementById('bgColor').addEventListener('input', updateCard);
document.getElementById('textColor').addEventListener('input', updateCard);
document.getElementById('accentColor').addEventListener('input', updateCard);

// Initialize card on page load
window.addEventListener('load', function() {
    updateCard();
    showNotification('Business Card Generator Loaded!', 'success');
});
