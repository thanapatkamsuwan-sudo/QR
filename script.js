document.getElementById('generateBtn').addEventListener('click', () => {
    let inputText = document.getElementById('textInput').value;

    if (!inputText) {
        console.error("Please enter text or URL.");
        return;
    }

    generateQRCode(inputText);
});

function generateQRCode(data) {
    document.getElementById('downloadBtn').style.display = "none"; // ซ่อนปุ่มดาวน์โหลด

    QRCode.toDataURL(data, { errorCorrectionLevel: 'H' }, function (err, url) {
        if (err) {
            console.error("Error generating QR Code:", err);
        } else {
            document.getElementById('qrcode').innerHTML = `<img src="${url}" alt="QR Code">`;

            const downloadBtn = document.getElementById('downloadBtn');
            downloadBtn.style.display = "block"; // แสดงปุ่มดาวน์โหลด
            downloadBtn.onclick = function () {
                const a = document.createElement('a');
                a.href = url;
                a.download = 'qrcode.png';
                a.click();
            };
        }
    });
}

// การเปลี่ยนธีม
const themeToggleButton = document.getElementById('themeToggle');
themeToggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDarkMode = document.body.classList.contains('dark');
    themeToggleButton.textContent = isDarkMode ? '🌞' : '🌙'; // เปลี่ยนไอคอน
});
