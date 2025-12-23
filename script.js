// وظائف التنقل بين الصفحات
function showPage(pageId) {
    // إخفاء كل الصفحات
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // إظهار الصفحة المطلوبة
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }
    
    // تشغيل صوت نقرة عند الانتقال
    playSound('soundClick');
}

function goHome() {
    showPage('home');
}

// وظائف تشغيل الأصوات
function playSound(id) {
    const sound = document.getElementById(id);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("Sound play blocked"));
    }
}

// وظائف إغلاق المودال
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// إغلاق المودال عند الضغط خارج المحتوى
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}