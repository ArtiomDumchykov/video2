const refs = {
    videoFileInput: document.querySelector('#videoFileInput'),
    videoPlayer: document.querySelector('#videoPlayer'),
    playbackRate: document.querySelector('#playbackRate'),
    dropZone: document.querySelector('#dropZone'),
    fileInfo: document.querySelector('#fileInfo'),
};

// INIT
document.addEventListener('DOMContentLoaded', () => {
    refs.videoFileInput.addEventListener('change', handleFile);
    refs.playbackRate.addEventListener('change', handleRate);

    refs.dropZone.addEventListener('click', () => {
        refs.videoFileInput.click();
    });

    setupDragAndDrop();
});

// FILE INPUT
function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    loadVideo(file);
}

// SPEED
function handleRate() {
    let rate = Number(this.value);
    if (Number.isNaN(rate)) return;

    rate = clamp(rate, 0.5, 3);
    refs.videoPlayer.playbackRate = rate;
    this.value = rate;
}

// DRAG & DROP
function setupDragAndDrop() {

    window.addEventListener('dragover', e => e.preventDefault());
    window.addEventListener('drop', e => e.preventDefault());

    refs.dropZone.addEventListener('dragover', e => {
        e.preventDefault();
        refs.dropZone.classList.add('dragover');
    });

    refs.dropZone.addEventListener('dragleave', () => {
        refs.dropZone.classList.remove('dragover');
    });

    refs.dropZone.addEventListener('drop', handleDrop);
}

function handleDrop(e) {
    e.preventDefault();
    refs.dropZone.classList.remove('dragover');

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
        alert('Можно загружать только видео');
        return;
    }

    loadVideo(file);
}

// LOAD VIDEO
function loadVideo(file) {
    const url = URL.createObjectURL(file);

    refs.videoPlayer.src = url;
    refs.videoPlayer.controls = true;

    refs.fileInfo.textContent = file.name;

    let rate = Number(refs.playbackRate.value);
    if (!Number.isNaN(rate)) {
        refs.videoPlayer.playbackRate = clamp(rate, 0.5, 3);
    }
}

// HELPERS
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

// const refs = {
//     videoFileInput: document.querySelector('#videoFileInput'),
//     videoPlayer: document.querySelector('#videoPlayer'),
//     playbackRate: document.querySelector('#playbackRate'),
//     dropZone: document.querySelector('#dropZone'),
//     fileInfo: document.querySelector('#fileInfo'),
// };

// document.addEventListener('DOMContentLoaded', init);

// function init() {
//     refs.videoFileInput.addEventListener('change', handleFileSelect);
//     refs.playbackRate.addEventListener('change', handleRateChange);

//     setupDragAndDrop();
// }

// // ---------------- FILE INPUT ----------------
// function handleFileSelect(e) {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     loadVideo(file);
// }

// // ---------------- RATE ----------------
// function handleRateChange() {
//     let rate = Number(this.value);
//     if (Number.isNaN(rate)) return;

//     rate = clamp(rate, 0.5, 3);

//     refs.videoPlayer.playbackRate = rate;
//     this.value = rate.toFixed(2);
// }

// // ---------------- DRAG & DROP FIX ----------------
// function setupDragAndDrop() {

//     // 🔥 КЛЮЧЕВОЕ ИСПРАВЛЕНИЕ — блокируем браузер полностью
//     window.addEventListener('dragover', e => {
//         e.preventDefault();
//     }, false);

//     window.addEventListener('drop', e => {
//         e.preventDefault();
//     }, false);

//     // визуал
//     refs.dropZone.addEventListener('dragover', (e) => {
//         e.preventDefault();
//         refs.dropZone.classList.add('dragover');
//     });

//     refs.dropZone.addEventListener('dragleave', () => {
//         refs.dropZone.classList.remove('dragover');
//     });

//     refs.dropZone.addEventListener('drop', handleDrop);
// }

// // ---------------- DROP ----------------
// function handleDrop(e) {
//     e.preventDefault();
//     refs.dropZone.classList.remove('dragover');

//     const file = e.dataTransfer.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith('video/')) {
//         alert('Только видео файлы');
//         return;
//     }

//     loadVideo(file);
// }

// // ---------------- VIDEO ----------------
// function loadVideo(file) {
//     const url = URL.createObjectURL(file);

//     refs.videoPlayer.src = url;
//     refs.videoPlayer.controls = true;

//     refs.fileInfo.textContent = file.name;

//     const rate = Number(refs.playbackRate.value);
//     if (!Number.isNaN(rate)) {
//         refs.videoPlayer.playbackRate = clamp(rate, 0.5, 3);
//     }
// }

// // ---------------- HELPERS ----------------
// function clamp(value, min, max) {
//     return Math.min(max, Math.max(min, value));
// }