// تهيئة الرسم
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const message = document.getElementById('message');

// مسار حرف الألف (نقاط بسيطة)
const letterPath = [
    {x: 200, y: 300},  // بداية
    {x: 200, y: 250},
    {x: 200, y: 200},
    {x: 200, y: 150},  // نهاية
];

let isDrawing = false;
let userPoints = [];

// رسم المسار الإرشادي
function drawGuide() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // رسم الخط المنقط
    ctx.setLineDash([10, 5]);
    ctx.strokeStyle = '#cbd5e0';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(letterPath[0].x, letterPath[0].y);
    for (let i = 1; i < letterPath.length; i++) {
        ctx.lineTo(letterPath[i].x, letterPath[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    
    // رسم النقاط
    letterPath.forEach(point => {
        ctx.fillStyle = '#4299e1';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 8, 0, Math.PI * 2);
        ctx.fill();
    });
}

// بدء الرسم
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    startDrawing(e.touches[0]);
});

// الرسم
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    draw(e.touches[0]);
});

// إنهاء الرسم
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('touchend', stopDrawing);

function startDrawing(e) {
    isDrawing = true;
    userPoints = [];
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    userPoints.push({x, y});
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    userPoints.push({x, y});
    
    // رسم خط المستخدم
    ctx.strokeStyle = '#2b6cb0';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(userPoints[userPoints.length-2].x, userPoints[userPoints.length-2].y);
    ctx.lineTo(x, y);
    ctx.stroke();
    
    // التحقق من التقدم
    checkProgress();
}

function stopDrawing() {
    isDrawing = false;
    if (userPoints.length > 10) {
        message.textContent = '👍 جيد! حاول مرة أخرى لتتحسن';
        message.style.color = '#38a169';
    }
}

function checkProgress() {
    if (userPoints.length > 30) {
        message.textContent = '🎉 مبروك! كتبت الحرف بنجاح';
        message.style.color = '#2f855a';
        // إرسال إشعار لـ FlutterFlow
        if (window.parent) {
            window.parent.postMessage('LETTER_COMPLETED', '*');
        }
    }
}

function resetDrawing() {
    userPoints = [];
    message.textContent = '✏️ ابدأ الرسم من جديد';
    message.style.color = '#2d3748';
    drawGuide();
}

// بدء التطبيق
drawGuide();
message.textContent = '✏️ اسحب إصبعك على النقاط الزرقاء';
