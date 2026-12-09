// Khởi tạo tài khoản mẫu nếu localStorage chưa có danh sách users
function initDefaultUsers() {
  const existingUsers = JSON.parse(localStorage.getItem("studyshare_users"));
  if (!existingUsers || existingUsers.length === 0) {
    const defaultUsers = [
      {
        id: 1,
        name: "Người Kiểm Duyệt",
        email: "mod@studyshare.vn",
        username: "mod_studyshare",
        password: "123",
        role: "moderator"
      },
      {
        id: 2,
        name: "Học Viên Mẫu",
        email: "user@studyshare.vn",
        username: "hocvien",
        password: "123",
        role: "user"
      }
    ];
    localStorage.setItem("studyshare_users", JSON.stringify(defaultUsers));
  }
}

initDefaultUsers();

// Chuyển đổi giữa tab Đăng nhập ('dn') và Đăng ký ('dk')
function switchTab(tab) {
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".form").forEach(form => form.classList.remove("active"));

  document.getElementById("tab-" + tab).classList.add("active");
  document.getElementById("form-" + tab).classList.add("active");
}

// Xử lý đăng ký tài khoản mới (mặc định role là "user")
function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;

  const users = JSON.parse(localStorage.getItem("studyshare_users") || "[]");

  const isEmailTaken = users.some(u => u.email === email);
  if (isEmailTaken) {
    alert("Email này đã được đăng ký!");
    return;
  }

  // Tạo username tự động từ phần trước @ của email để có thể đăng nhập bằng cả email hoặc tên đăng nhập
  const baseUsername = email.split("@")[0];
  const newUser = {
    id: Date.now(),
    name: name,
    email: email,
    username: baseUsername,
    password: password,
    role: "user"
  };

  users.push(newUser);
  localStorage.setItem("studyshare_users", JSON.stringify(users));

  alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
  event.target.reset();
  switchTab("dn");
}

// Xử lý đăng nhập và kiểm tra vai trò moderator / user
function handleLogin(event) {
  event.preventDefault();

  const accountInput = document.getElementById("login-account").value.trim();
  const password = document.getElementById("login-password").value;
  const remember = document.getElementById("remember-me").checked;

  const users = JSON.parse(localStorage.getItem("studyshare_users") || "[]");

  const matchedUser = users.find(
    u =>
      (u.email.toLowerCase() === accountInput.toLowerCase() ||
        u.username.toLowerCase() === accountInput.toLowerCase()) &&
      u.password === password
  );

  if (!matchedUser) {
    alert("Sai email/tên đăng nhập hoặc mật khẩu!");
    return;
  }

  const sessionData = {
    id: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
    role: matchedUser.role,
    remember: remember
  };

  localStorage.setItem("studyshare_current_user", JSON.stringify(sessionData));

  if (matchedUser.role === "moderator") {
    alert("Xin chào Người kiểm duyệt: " + matchedUser.name);
    // Đổi tên file trang kiểm duyệt cho khớp với dự án của bạn, ví dụ:
    // window.location.href = "kiemduyet.html";
  } else {
    alert("Xin chào Người dùng: " + matchedUser.name);
    // Đổi tên file trang chủ cho khớp với dự án của bạn, ví dụ:
    // window.location.href = "trangchu.html";
  }
}