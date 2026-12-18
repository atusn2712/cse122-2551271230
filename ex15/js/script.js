const phepTinhEl = document.getElementById('phep-tinh');
const ketQuaEl = document.getElementById('ket-qua');
const banPhim = document.querySelector('.ban-phim');
let bieuThuc = '';
let vuaTinh = false;

function hienThi() {
    phepTinhEl.textContent = bieuThuc;
}

function tinhBieuThuc(chuoi) {
    let viTri = 0;

    function giaTri() {
        if (chuoi[viTri] === '+' || chuoi[viTri] === '−') {
            const dau = chuoi[viTri++];
            const so = giaTri();
            return dau === '−' ? -so : so;
        }

        if (chuoi[viTri] === '(') {
            viTri++;
            const so = tong();
            if (chuoi[viTri++] !== ')') {
                throw new Error('Ngoặc không khớp');
            }
            return so;
        }

        const so = chuoi.slice(viTri).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+−-]?\d+)?/i);
        if (!so) {
            throw new Error('Thiếu số');
        }
        viTri += so[0].length;
        return Number(so[0].replace('−', '-'));
    }

    function tich() {
        let ketQua = giaTri();
        while (['×', '÷', '%'].includes(chuoi[viTri])) {
            const phep = chuoi[viTri++];
            const so = giaTri();
            if ((phep === '÷' || phep === '%') && so === 0) {
                throw new Error('Không thể chia cho 0');
            }
            if (phep === '×') ketQua *= so;
            else if (phep === '÷') ketQua /= so;
            else ketQua %= so;
        }
        return ketQua;
    }

    function tong() {
        let ketQua = tich();
        while (['+', '−'].includes(chuoi[viTri])) {
            const phep = chuoi[viTri++];
            const so = tich();
            ketQua = phep === '+' ? ketQua + so : ketQua - so;
        }
        return ketQua;
    }

    const ketQua = tong();
    if (viTri !== chuoi.length || !Number.isFinite(ketQua)) {
        throw new Error('Biểu thức không hợp lệ');
    }
    return ketQua;
}

function themGiaTri(giaTri) {
    if (vuaTinh) {
        bieuThuc = /[0-9.(]/.test(giaTri) || ketQuaEl.textContent === 'Lỗi'
            ? '' : ketQuaEl.textContent.replace('-', '−');
        vuaTinh = false;
    }

    const cuoi = bieuThuc.slice(-1);
    if ('+×÷%'.includes(giaTri) && (!cuoi || '+−×÷%('.includes(cuoi))) return;
    if (giaTri === '−' && cuoi === '−') return;
    if (giaTri === '.') {
        const soCuoi = bieuThuc.match(/[\d.]+$/);
        if (soCuoi && soCuoi[0].includes('.')) return;
        if (!soCuoi) bieuThuc += cuoi === ')' ? '×0' : '0';
    }
    if (giaTri === '(' && /[\d)]/.test(cuoi)) bieuThuc += '×';
    if (giaTri === ')' && (!/[\d.)]/.test(cuoi)
        || (bieuThuc.match(/\(/g) || []).length <= (bieuThuc.match(/\)/g) || []).length)) return;
    if (/\d/.test(giaTri) && cuoi === ')') bieuThuc += '×';
    bieuThuc += giaTri;
    hienThi();
}

function themNgoac() {
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    themGiaTri(mo > dong && /[\d.)]$/.test(bieuThuc) ? ')' : '(');
}

function tinhKetQua() {
    if (!bieuThuc) return;
    try {
        ketQuaEl.textContent = String(Number(tinhBieuThuc(bieuThuc).toPrecision(12)));
    } catch {
        ketQuaEl.textContent = 'Lỗi';
    }
    vuaTinh = true;
}

function xoaHet() {
    bieuThuc = '';
    vuaTinh = false;
    ketQuaEl.textContent = '0';
    hienThi();
}

banPhim.addEventListener('click', (event) => {
    const nut = event.target.closest('button');
    if (!nut) return;
    if (nut.dataset.action === 'clear') xoaHet();
    else if (nut.dataset.action === 'equals') tinhKetQua();
    else if (nut.dataset.action === 'paren') themNgoac();
    else themGiaTri(nut.dataset.value);
});

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const phim = event.key;
    const phep = { '-': '−', '*': '×', '/': '÷' };
    if (/^[0-9.+%()]$/.test(phim) || phep[phim]) {
        event.preventDefault();
        themGiaTri(phep[phim] || phim);
    } else if (phim === 'Enter' || phim === '=') {
        if (phim === 'Enter' && event.target instanceof HTMLButtonElement) return;
        event.preventDefault();
        tinhKetQua();
    } else if (phim === 'Backspace') {
        event.preventDefault();
        bieuThuc = bieuThuc.slice(0, -1);
        vuaTinh = false;
        hienThi();
    } else if (phim === 'Escape') {
        xoaHet();
    }
});
