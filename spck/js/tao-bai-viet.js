const formBaiViet = document.getElementById("formTaoBaiViet");
const moTaNguoiDang = document.getElementById("moTaNguoiDang");

function layNguoiDung() {
  const nguoiDung = layDS("nguoiDungHienTai", null);
  if (nguoiDung && moTaNguoiDang) {
    moTaNguoiDang.textContent = "Đang đăng dưới tên: " + nguoiDung.ten;
  }
  return nguoiDung;
}

layNguoiDung();

if (formBaiViet) {
  formBaiViet.onsubmit = function (e) {
    e.preventDefault();

    const nguoiDung = layNguoiDung();
    if (!nguoiDung) {
      alert("Vui lòng đăng nhập trước khi đăng bài!");
      return;
    }

    const baiMoi = {
      id: Date.now(),
      tieuDe: document.getElementById("tieuDeBaiViet").value.trim(),
      loai: document.getElementById("loaiBaiViet").value,
      phamVi: document.getElementById("phamViBaiViet").value,
      monHoc: document.getElementById("monHocBaiViet").value.trim() || "Chung",
      noiDung: document.getElementById("noiDungBaiViet").value.trim(),
      tacGia: nguoiDung.ten,
      ngayTao: new Date().toLocaleDateString("vi-VN"),
    };

    const danhSach = layDS("danhSachBaiViet", []);
    danhSach.unshift(baiMoi);
    luuDS("danhSachBaiViet", danhSach);

    formBaiViet.reset();
    alert("Đã đăng bài!");
  };
}
