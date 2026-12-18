const formDangKy = document.getElementById('the-dk');

const truongDuLieu = [
    {
        id: 'ho-ten',
        kiemTra(giaTri) {
            const ten = giaTri.trim();

            if (ten === '') {
                return 'Vui lòng nhập họ và tên';
            }

            if (ten.length < 2) {
                return 'Họ và tên phải có ít nhất 2 ký tự';
            }

            return '';
        }
    },
    {
        id: 'email',
        kiemTra(giaTri) {
            const email = giaTri.trim();

            if (email === '') {
                return 'Vui lòng nhập email';
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
                return 'Email không hợp lệ (cần đúng định dạng tên@tên-miền)';
            }

            return '';
        }
    },
    {
        id: 'mat-khau',
        kiemTra(giaTri) {
            if (giaTri.length < 6) {
                return 'Mật khẩu phải có ít nhất 6 ký tự';
            }

            return '';
        }
    },
    {
        id: 'xac-nhan',
        kiemTra(giaTri) {
            if (giaTri === '') {
                return 'Vui lòng xác nhận mật khẩu';
            }

            if (giaTri !== document.getElementById('mat-khau').value) {
                return 'Mật khẩu xác nhận không khớp';
            }

            return '';
        }
    }
];

function capNhatTruong(truong) {
    const input = document.getElementById(truong.id);
    const thongBao = document.getElementById(`tb-${truong.id}`);
    const loi = truong.kiemTra(input.value);
    input.setAttribute('aria-invalid', String(loi !== ''));
    input.setAttribute('aria-describedby', thongBao.id);

    input.classList.remove('loi', 'ok');
    thongBao.classList.remove('loi', 'ok');

    if (loi !== '') {
        input.classList.add('loi');
        thongBao.classList.add('loi');
        thongBao.textContent = `✗ ${loi}`;
        return false;
    }

    input.classList.add('ok');
    thongBao.classList.add('ok');
    thongBao.textContent = '✓ Hợp lệ';
    return true;
}

truongDuLieu.forEach((truong) => {
    const input = document.getElementById(truong.id);

    input.addEventListener('input', () => {
        capNhatTruong(truong);

        if (truong.id === 'mat-khau') {
            const xacNhan = truongDuLieu.find((item) => item.id === 'xac-nhan');

            if (document.getElementById('xac-nhan').value !== '') {
                capNhatTruong(xacNhan);
            }
        }
    });
});

formDangKy.addEventListener('submit', (event) => {
    event.preventDefault();

    truongDuLieu.forEach(capNhatTruong);
});
