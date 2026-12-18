const formDangKy = document.getElementById('the-dk');
const oMatKhau = document.getElementById('mat-khau');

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

            if (!/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(email)) {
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

            if (giaTri !== oMatKhau.value) {
                return 'Mật khẩu xác nhận không khớp';
            }

            return '';
        }
    }
].map((truong) => ({
    ...truong,
    input: document.getElementById(truong.id),
    thongBao: document.getElementById(`tb-${truong.id}`)
}));
const truongXacNhan = truongDuLieu.find((truong) => truong.id === 'xac-nhan');

function capNhatTruong(truong) {
    const { input, thongBao } = truong;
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
    truong.input.addEventListener('input', () => {
        capNhatTruong(truong);

        if (truong.id === 'mat-khau' && truongXacNhan.input.value !== '') {
            capNhatTruong(truongXacNhan);
        }
    });
});

formDangKy.addEventListener('submit', (event) => {
    event.preventDefault();

    truongDuLieu.forEach(capNhatTruong);
});
