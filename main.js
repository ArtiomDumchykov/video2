const dropZone = document.getElementById('dropZone');
const fileInfo = document.getElementById('fileInfo');

dropZone.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', e => {
    e.preventDefault();

    dropZone.classList.remove('dragover');

    const file = e.dataTransfer.files[0];

    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.mp4')) {
        alert('Поддерживается только MP4');
        return;
    }

    videoPlayer.src = URL.createObjectURL(file);

    fileInfo.textContent =
        `${file.name} • ${(file.size / 1024 / 1024).toFixed(2)} MB`;
});