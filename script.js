const qrInput = document.getElementById('qrInput');
const generateBtn = document.getElementById('generateBtn');
const qrcodeContainer = document.getElementById('qrcode');
const downloadBtn = document.getElementById('downloadBtn');

let qrCodeObj = null;

generateBtn.addEventListener('click', () => {
    const text = qrInput.value.trim();
    
    if (!text) {
        alert('Por favor, insira um texto ou URL válida.');
        return;
    }

    document.querySelector('.right-panel').classList.remove('hidden');

    // Limpar QR code anterior
    qrcodeContainer.innerHTML = '';
    
    // Gerar novo QR code
    qrCodeObj = new QRCode(qrcodeContainer, {
        text: text,
        width: 250,
        height: 250
    });
});

// Opção para gerar ao pressionar "Enter"
qrInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateBtn.click();
    }
});

downloadBtn.addEventListener('click', () => {
    const qrImage = qrcodeContainer.querySelector('img');
    const qrCanvas = qrcodeContainer.querySelector('canvas');
    
    if (!qrImage && !qrCanvas) {
        alert('Gere um QR Code primeiro antes de fazer o download.');
        return;
    }

    // QRCode.js pode renderizar como img ou canvas dependendo do navegador
    let imageUrl = '';
    
    if (qrImage && qrImage.getAttribute('src')) {
        imageUrl = qrImage.getAttribute('src');
    } else if (qrCanvas) {
        imageUrl = qrCanvas.toDataURL("image/png");
    }

    if (imageUrl) {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = 'qrcode.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        // As vezes demora um pouquinho para gerar a imagem base64 no src da tag img
        setTimeout(() => {
            const retryImg = qrcodeContainer.querySelector('img');
            if (retryImg && retryImg.getAttribute('src')) {
                const link = document.createElement('a');
                link.href = retryImg.getAttribute('src');
                link.download = 'qrcode.png';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        }, 100);
    }
});
