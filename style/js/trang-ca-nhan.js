const user = JSON.parse(localStorage.getItem("nguoiDungHienTai"));
if (!user) {
  alert("Vui lòng đăng nhập!");
  location.href = "trang-chu.html";
}

const layDS = (k, m) => JSON.parse(localStorage.getItem(k)) || m;
const luuDS = (k, v) => localStorage.setItem(k, JSON.stringify(v));

function render() {
  user.banBe = user.banBe || [];
  document.getElementById("tieuDeCaNhan").textContent = "Xin chào, " + user.ten;
  document.getElementById("hoTen").value = user.ten;
  document.getElementById("gioiThieu").value = user.gioiThieu || "";

  const moTaEl = document.getElementById("moTaGioiThieu");
  if (moTaEl) {
    moTaEl.textContent = user.gioiThieu || "Chưa có phần giới thiệu.";
  }

  const bai = layDS("danhSachBaiViet", []);
  const daLuu = layDS("taiLieuDaLuu", {})[user.ten] || [];
  const counts = [
    [
      bai.filter((b) => b.loai === "thao-luan" && b.tacGia === user.ten).length,
      "Bài thảo luận",
    ],
    [
      bai.filter((b) => b.loai === "tai-lieu" && b.tacGia === user.ten).length,
      "Tài liệu chia sẻ",
    ],
    [daLuu.length, "Nội dung đã lưu"],
    [user.banBe.length, "Bạn bè"],
  ];
  document.getElementById("thongKeCaNhan").innerHTML = counts
    .map(([n, t]) => `<div class="o-thong-ke"><b>${n}</b><p>${t}</p></div>`)
    .join("");

  const banGoiY = ["Minh Anh", "Hoàng Nam", "Thảo Vy"].filter(
    (t) => t !== user.ten,
  );
  document.getElementById("danhSachBanBe").innerHTML = banGoiY
    .map(
      (t) =>
        `<div class="the-bai-viet"><b>${t}</b> ${user.banBe.includes(t) ? "<span>✓ Bạn bè</span>" : `<button onclick="ketBan('${t}')">+ Kết bạn</button>`}</div>`,
    )
    .join("");

  const dsLuu = bai.filter((b) => daLuu.includes(b.id));
  document.getElementById("danhSachDaLuu").innerHTML = dsLuu.length
    ? dsLuu
        .map(
          (b) =>
            `<div class="the-bai-viet"><b>${b.tieuDe}</b><small>Tác giả: ${b.tacGia}</small></div>`,
        )
        .join("")
    : "<p>Chưa lưu tài liệu nào.</p>";
}

function ketBan(ten) {
  if (!user.banBe.includes(ten)) user.banBe.push(ten);
  luuDS("nguoiDungHienTai", user);
  render();
}

document.getElementById("formHoSo").onsubmit = (e) => {
  e.preventDefault();
  user.ten = document.getElementById("hoTen").value.trim() || user.ten;
  user.gioiThieu = document.getElementById("gioiThieu").value.trim();
  luuDS("nguoiDungHienTai", user);
  render();
  alert("Đã lưu!");
};

render();
