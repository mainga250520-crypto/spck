const user = JSON.parse(localStorage.getItem("nguoiDungHienTai"));
document.getElementById("tenTaiKhoan").textContent = user
  ? user.ten
  : "Khách truy cập";
document.getElementById("trangThaiTaiKhoan").textContent = user
  ? user.vaiTro
  : "Chưa đăng nhập";

if (!user) {
  document
    .querySelectorAll(
      'a[href*="tao-bai-viet"], a[href*="trang-ca-nhan"], a[href*="kiem-duyet"]',
    )
    .forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        alert("Vui lòng đăng nhập để sử dụng chức năng này!");
      };
    });
}
