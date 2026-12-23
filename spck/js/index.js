document.addEventListener("DOMContentLoaded", () => {
  const user =
    typeof layDS === "function"
      ? layDS("nguoiDungHienTai", null)
      : JSON.parse(localStorage.getItem("nguoiDungHienTai") || "null");

  const tenEl = document.getElementById("tenTaiKhoan");
  const trangThaiEl = document.getElementById("trangThaiTaiKhoan");

  if (tenEl) tenEl.textContent = user ? user.ten : "Khách truy cập";
  if (trangThaiEl) {
    trangThaiEl.textContent = user
      ? user.vaiTro || "Thành viên"
      : "Chưa đăng nhập";
  }
});
