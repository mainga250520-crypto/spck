const layDS = (khoa, macdinh) => {
  try {
    const duLieu = localStorage.getItem(khoa);
    return duLieu ? JSON.parse(duLieu) : macdinh;
  } catch {
    return macdinh;
  }
};

const luuDS = (khoa, giatri) =>
  localStorage.setItem(khoa, JSON.stringify(giatri));

function dongBoDieuHuong() {
  const user = layDS("nguoiDungHienTai", null);

  const tenEl = document.getElementById("tenTaiKhoan");
  const trangThaiEl = document.getElementById("trangThaiTaiKhoan");
  const nutDangXuat = document.getElementById("nutDangXuat");

  const nhomNutKhach = document.getElementById("nhomNutKhach");
  const nhomTaiKhoan = document.getElementById("nhomTaiKhoan");

  if (tenEl) tenEl.textContent = user ? user.ten : "Khách truy cập";
  if (trangThaiEl) {
    trangThaiEl.textContent = user
      ? user.vaiTro || "Thành viên"
      : "Chưa đăng nhập";
  }
  if (nhomNutKhach) {
    nhomNutKhach.style.display = user ? "none" : "inline-block";
  }
  if (nhomTaiKhoan) {
    nhomTaiKhoan.style.display = user ? "flex" : "none";
  }
  if (nutDangXuat) {
    nutDangXuat.style.display = user ? "inline-block" : "none";
  }

  document
    .querySelectorAll(
      'a[href*="tao-bai-viet"], a[href*="trang-ca-nhan"], a[href*="kiem-duyet"]',
    )
    .forEach((a) => {
      a.onclick = null;

      if (!user) {
        a.onclick = (e) => {
          e.preventDefault();
          alert("Vui lòng đăng nhập để sử dụng chức năng này!");
        };
      } else if (
        a.href.includes("kiem-duyet") &&
        user?.vaiTro !== "Người kiểm duyệt"
      ) {
        a.onclick = (e) => {
          e.preventDefault();
          alert("Chỉ người kiểm duyệt mới được sử dụng chức năng này!");
        };
      }
    });
}

function dangXuat() {
  localStorage.removeItem("nguoiDungHienTai");
  dongBoDieuHuong();
  location.href = location.pathname.includes("/pages/")
    ? "../index.html"
    : "index.html";
}

document.addEventListener("DOMContentLoaded", dongBoDieuHuong);
window.addEventListener("pageshow", dongBoDieuHuong);
window.addEventListener("storage", (e) => {
  if (e.key === "nguoiDungHienTai") dongBoDieuHuong();
});
