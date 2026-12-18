const congGat = document.getElementById('cong-gat');
const ghiChu = document.getElementById('ghi-chu');

function datCheDo(toi) {
    document.body.classList.toggle('toi', toi);
    congGat.setAttribute('aria-checked', String(toi));
    ghiChu.textContent = toi
        ? 'Đây là giao diện ở chế độ Tối (đang bật).'
        : 'Đây là giao diện ở chế độ Sáng (đang bật).';
}

congGat.addEventListener('click', () => {
    datCheDo(!document.body.classList.contains('toi'));
});
