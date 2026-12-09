const layDS = (k, m) => JSON.parse(localStorage.getItem(k)) || m;
const luuDS = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const user = layDS("nguoiDungHienTai", null);
if (!user || !user.ten) {
  alert("Vui lòng đăng nhập trước khi tạo bài viết!");
  location.href = "dangnhap.html";
}

function renderBai() {
  const ds = layDS("danhSachBaiViet", []).filter((b) => b.tacGia === user.ten);
  const moTa = document.getElementById("moTaNguoiDang");
  if (moTa) moTa.textContent = "Đang đăng bài dưới tên: " + user.ten;

  document.getElementById("danhSachBaiCuaToi").innerHTML = ds.length
    ? ds
        .map(
          (b) => `
      <div class="the-bai-viet">
        <div>
          <b>${b.tieuDe}</b>
          <small>${b.loai === "tai-lieu" ? "Tài liệu chia sẻ" : "Bài thảo luận"}${b.monHoc ? " · " + b.monHoc : ""}</small>
          <p>${b.noiDung}</p>
        </div>
        <button type="button" onclick="xoaBai('${b.id}')">Xóa</button>
      </div>`,
        )
        .join("")
    : "<p>Bạn chưa có bài viết nào.</p>";
}

function xoaBai(id) {
  luuDS(
    "danhSachBaiViet",
    layDS("danhSachBaiViet", []).filter((b) => b.id !== id),
  );
  renderBai();
}

document.getElementById("formTaoBaiViet").onsubmit = (e) => {
  e.preventDefault();
  const tieuDe = document.getElementById("tieuDeBaiViet").value.trim();
  const loai = document.getElementById("loaiBaiViet").value;
  const monHoc = document.getElementById("monHocBaiViet").value.trim();
  const noiDung = document.getElementById("noiDungBaiViet").value.trim();
  if (!tieuDe || !noiDung) return;

  const ds = layDS("danhSachBaiViet", []);
  ds.unshift({
    id: "bv_" + Date.now(),
    tieuDe,
    loai,
    monHoc,
    noiDung,
    tacGia: user.ten,
    ngayTao: new Date().toLocaleDateString("vi-VN"),
  });
  luuDS("danhSachBaiViet", ds);
  e.target.reset();
  alert("Đã đăng bài thành công!");
  renderBai();
};

renderBai();
