document.addEventListener("DOMContentLoaded", function () {
  if (typeof layDS !== "function") return;

  const nguoiDung = layDS("nguoiDungHienTai", null);
  if (!nguoiDung || !nguoiDung.ten) return;

  const tieuDe = document.getElementById("tieuDeCaNhan");
  const moTa = document.getElementById("moTaGioiThieu");
  const formHoSo = document.getElementById("formHoSo");
  const oHoTen = document.getElementById("hoTen");
  const oGioiThieu = document.getElementById("gioiThieu");

  if (tieuDe) tieuDe.textContent = "Xin chào, " + nguoiDung.ten;
  if (moTa && nguoiDung.gioiThieu) moTa.textContent = nguoiDung.gioiThieu;
  if (oHoTen) oHoTen.value = nguoiDung.ten;
  if (oGioiThieu) oGioiThieu.value = nguoiDung.gioiThieu || "";

  if (!formHoSo) return;

  formHoSo.addEventListener("submit", function (e) {
    e.preventDefault();

    const tenMoi = oHoTen ? oHoTen.value.trim() : nguoiDung.ten;
    const gioiThieuMoi = oGioiThieu ? oGioiThieu.value.trim() : "";

    nguoiDung.ten = tenMoi || nguoiDung.ten;
    nguoiDung.gioiThieu = gioiThieuMoi;

    if (typeof luuDS === "function") {
      luuDS("nguoiDungHienTai", nguoiDung);
    }

    if (tieuDe) tieuDe.textContent = "Xin chào, " + nguoiDung.ten;
    if (moTa) {
      moTa.textContent =
        nguoiDung.gioiThieu ||
        "Sinh viên năm 2 · Thích chia sẻ ghi chú, đề cương và trao đổi bài tập.";
    }

    if (typeof dongBoDieuHuong === "function") {
      dongBoDieuHuong();
    }

    alert("Đã cập nhật hồ sơ!");
  });
});
