<<<<<<< HEAD
// Khởi tạo tài khoản mẫu nếu localStorage chưa có danh sách users
function initDefaultUsers() {
  const existingUsers = JSON.parse(localStorage.getItem("studyshare_users"));
=======

// Khởi tạo tài khoản mẫu nếu localStorage chưa có danh sách users
function initDefaultUsers() {
  const existingUsers = JSON.parse(
    localStorage.getItem("studyshare_users") || "[]"
  );

>>>>>>> quynhnguyen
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
<<<<<<< HEAD
    localStorage.setItem("studyshare_users", JSON.stringify(defaultUsers));
  }
}

initDefaultUsers();

// Chuyển đổi giữa tab Đăng nhập ('dn') và Đăng ký ('dk')
function switchTab(tab) {
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".form").forEach(form => form.classList.remove("active"));
=======

    localStorage.setItem(
      "studyshare_users",
      JSON.stringify(defaultUsers)
    );
  }
}

// Khởi tạo tài khoản mẫu
initDefaultUsers();


// Chuyển đổi giữa tab Đăng nhập và Đăng ký
function switchTab(tab) {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.querySelectorAll(".form").forEach(form => {
    form.classList.remove("active");
  });
>>>>>>> quynhnguyen

  document.getElementById("tab-" + tab).classList.add("active");
  document.getElementById("form-" + tab).classList.add("active");
}

<<<<<<< HEAD
// Xử lý đăng ký tài khoản mới (mặc định role là "user")
=======

// Xử lý đăng ký tài khoản mới
>>>>>>> quynhnguyen
function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;

<<<<<<< HEAD
  const users = JSON.parse(localStorage.getItem("studyshare_users") || "[]");

  const isEmailTaken = users.some(u => u.email === email);
=======
  const users = JSON.parse(
    localStorage.getItem("studyshare_users") || "[]"
  );

  // Kiểm tra email đã tồn tại chưa
  const isEmailTaken = users.some(u => u.email === email);

>>>>>>> quynhnguyen
  if (isEmailTaken) {
    alert("Email này đã được đăng ký!");
    return;
  }

<<<<<<< HEAD
  // Tạo username tự động từ phần trước @ của email để có thể đăng nhập bằng cả email hoặc tên đăng nhập
  const baseUsername = email.split("@")[0];
=======
  // Tạo username từ email
  const baseUsername = email.split("@")[0];

>>>>>>> quynhnguyen
  const newUser = {
    id: Date.now(),
    name: name,
    email: email,
    username: baseUsername,
    password: password,
    role: "user"
  };

  users.push(newUser);
<<<<<<< HEAD
  localStorage.setItem("studyshare_users", JSON.stringify(users));

  alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
=======

  localStorage.setItem(
    "studyshare_users",
    JSON.stringify(users)
  );

  alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");

>>>>>>> quynhnguyen
  event.target.reset();
  switchTab("dn");
}

<<<<<<< HEAD
// Xử lý đăng nhập và kiểm tra vai trò moderator / user
=======

// Xử lý đăng nhập
>>>>>>> quynhnguyen
function handleLogin(event) {
  event.preventDefault();

  const accountInput = document.getElementById("login-account").value.trim();
  const password = document.getElementById("login-password").value;
  const remember = document.getElementById("remember-me").checked;

<<<<<<< HEAD
  const users = JSON.parse(localStorage.getItem("studyshare_users") || "[]");

  const matchedUser = users.find(
    u =>
      (u.email.toLowerCase() === accountInput.toLowerCase() ||
        u.username.toLowerCase() === accountInput.toLowerCase()) &&
      u.password === password
  );

=======
  const users = JSON.parse(
    localStorage.getItem("studyshare_users") || "[]"
  );

  // Kiểm tra tài khoản và mật khẩu
  const matchedUser = users.find(u =>
    (u.email.toLowerCase() === accountInput.toLowerCase() ||
      u.username.toLowerCase() === accountInput.toLowerCase()) &&
    u.password === password
  );

  // Nếu sai tài khoản hoặc mật khẩu
>>>>>>> quynhnguyen
  if (!matchedUser) {
    alert("Sai email/tên đăng nhập hoặc mật khẩu!");
    return;
  }

<<<<<<< HEAD
=======
  // Lưu thông tin người dùng đang đăng nhập
>>>>>>> quynhnguyen
  const sessionData = {
    id: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
    role: matchedUser.role,
    remember: remember
  };

<<<<<<< HEAD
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
=======
  localStorage.setItem(
    "studyshare_current_user",
    JSON.stringify(sessionData)
  );

  // Chuyển trang theo vai trò
  if (matchedUser.role === "moderator") {
    alert("Xin chào Người kiểm duyệt: " + matchedUser.name);

    // Chuyển đến trang kiểm duyệt
    window.location.href = "kiemduyet.html";

  } else {
    alert("Xin chào: " + matchedUser.name);

    // Chuyển đến trang cá nhân
    window.location.href = "trang-ca-nhan.html";
  }
}
>>>>>>> quynhnguyen
