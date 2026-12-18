const formNhap = document.getElementById('thanh-nhap');
const oViecMoi = document.getElementById('viec-moi');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

const congViec = [
    { ten: 'Đọc chương HTML5 cơ bản', xong: true },
    { ten: 'Làm bài tập CSS Grid', xong: false },
    { ten: 'Quay video OBS nộp bài', xong: false }
];

function capNhatDem() {
    const chuaXong = congViec.filter((viec) => !viec.xong).length;
    chanTrang.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

function veDanhSach() {
    danhSach.innerHTML = '';

    congViec.forEach((viec, index) => {
        const li = document.createElement('li');
        li.className = viec.xong ? 'done' : '';

        const oKiem = document.createElement('button');
        oKiem.type = 'button';
        oKiem.className = 'o-kiem';
        oKiem.setAttribute('aria-label', `Đánh dấu hoàn thành: ${viec.ten}`);
        oKiem.setAttribute('aria-pressed', String(viec.xong));

        const tenViec = document.createElement('span');
        tenViec.className = 'ten-viec';
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';

        li.addEventListener('click', () => {
            congViec[index].xong = !congViec[index].xong;
            veDanhSach();
        });

        nutXoa.addEventListener('click', (event) => {
            event.stopPropagation();
            congViec.splice(index, 1);
            veDanhSach();
        });

        li.append(oKiem, tenViec, nutXoa);
        danhSach.append(li);
    });

    capNhatDem();
}

formNhap.addEventListener('submit', (event) => {
    event.preventDefault();

    const ten = oViecMoi.value.trim();

    if (ten === '') {
        return;
    }

    congViec.push({ ten, xong: false });
    oViecMoi.value = '';
    veDanhSach();
    oViecMoi.focus();
});

veDanhSach();
