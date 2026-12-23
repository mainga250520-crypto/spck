const STORAGE_KEYS = {
  currentUser: "studyshare_current_user",
  docs: "studyshare_docs",
  saved: "studyshare_saved_docs",
  reports: "studyshare_reports"
};

function initDocsData() {
  if (!localStorage.getItem(STORAGE_KEYS.docs)) {
    const sampleDocs = [
      {
        id: 101,
        title: "Tổng hợp HTML5 & CSS3 Responsive",
        description: "Tóm tắt bố cục Flexbox, Grid, media query và các mẫu giao diện thực hành cho sinh viên.",
        topic: "Lập trình Web",
        visibility: "Public",
        status: "approved",
        author: "Học Viên Mẫu",
        downloads: 42,
        createdAt: 1700000001
      },
      {
        id: 102,
        title: "Thiết kế ERD & Chuẩn hóa CSDL",
        description: "Hướng dẫn xác định thực thể, mối quan hệ và chuẩn hóa 1NF, 2NF, 3NF kèm ví dụ minh họa.",
        topic: "Cơ sở dữ liệu",
        visibility: "Public",
        status: "approved",
        author: "Học Viên Mẫu",
        downloads: 29,
        createdAt: 1700000002
      },
      {
        id: 103,
        title: "Ghi chú ôn tập & tổng hợp câu hỏi",
        description: "Bộ câu hỏi ôn tập trọng tâm và mẹo ghi nhớ nhanh trước kỳ thi kết thúc học phần.",
        topic: "Kỹ năng học tập",
        visibility: "Friends",
        status: "approved",
        author: "Học Viên Mẫu",
        downloads: 14,
        createdAt: 1700000003
      },
      {
        id: 104,
        title: "Bản nháp cá nhân chưa đăng",
        description: "Tài liệu cá nhân đang soạn thảo.",
        topic: "Lập trình Web",
        visibility: "Only Me",
        status: "pending",
        author: "Học Viên Mẫu",
        downloads: 2,
        createdAt: 1700000004
      }
    ];
    localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(sampleDocs));
  }

  if (!localStorage.getItem(STORAGE_KEYS.saved)) {
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify([101]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.reports)) {
    localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify([]));
  }
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.currentUser) || "null");
}

function getRole() {
  const user = getCurrentUser();
  return user && user.role ? user.role : "guest";
}

function handleLogout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  renderHeader();
  renderDocs();
}

function renderHeader() {
  const user = getCurrentUser();
  const role = getRole();

  const statusEl = document.getElementById("user-status");
  const loginLink = document.getElementById("login-link");
  const logoutBtn = document.getElementById("logout-btn");
  const shareSection = document.getElementById("share-section");
  const sidebarName = document.getElementById("sidebar-user-name");
  const sidebarRole = document.getElementById("sidebar-user-role");

  if (!user) {
    if (statusEl) statusEl.innerHTML = "Đang xem với tư cách <strong>Khách thăm (Guest)</strong>";
    if (loginLink) loginLink.style.display = "inline-flex";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (shareSection) shareSection.style.display = "none";
    if (sidebarName) sidebarName.textContent = "Khách truy cập";
    if (sidebarRole) sidebarRole.textContent = "GUEST · Chưa đăng nhập";
  } else {
    if (statusEl) statusEl.innerHTML = `Xin chào <strong>${user.name}</strong> (${role.toUpperCase()})`;
    if (loginLink) loginLink.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-flex";
    if (shareSection) shareSection.style.display = "block";
    if (sidebarName) sidebarName.textContent = user.name;
    if (sidebarRole) sidebarRole.textContent = role.toUpperCase();
  }
}

function handleShareDoc(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const role = getRole();

  if (!user || role === "guest") {
    alert("Vui lòng đăng nhập để chia sẻ tài liệu!");
    return;
  }

  const title = document.getElementById("doc-title").value.trim();
  const topic = document.getElementById("doc-topic").value;
  const visibility = document.getElementById("doc-visibility").value;

  const docs = JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "[]");
  docs.unshift({
    id: Date.now(),
    title,
    description: "Tài liệu học tập được chia sẻ bởi cộng đồng StudyShare.",
    topic,
    visibility,
    status: role === "moderator" ? "approved" : "pending",
    author: user.name,
    downloads: 0,
    createdAt: Date.now()
  });

  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(docs));
  event.target.reset();
  alert(role === "moderator" ? "Đã đăng tài liệu!" : "Đã gửi tài liệu, đang chờ duyệt!");
  renderDocs();
}

function resetFilters() {
  document.getElementById("search-input").value = "";
  document.getElementById("topic-filter").value = "all";
  document.getElementById("sort-select").value = "newest";
  renderDocs();
}

function downloadDoc(docId) {
  const docs = JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "[]");
  const doc = docs.find(item => item.id === docId);
  if (!doc) return;

  doc.downloads += 1;
  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(docs));
  alert(`Mở / tải tài liệu: "${doc.title}" (Tổng lượt tải: ${doc.downloads})`);
  renderDocs();
}

function toggleSaveDoc(docId) {
  if (getRole() === "guest") {
    alert("Vui lòng đăng nhập để lưu tài liệu!");
    return;
  }

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]");
  const index = saved.indexOf(docId);

  if (index >= 0) {
    saved.splice(index, 1);
  } else {
    saved.push(docId);
  }

  localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(saved));
  renderDocs();
}

function reportDoc(docId) {
  if (getRole() === "guest") {
    alert("Vui lòng đăng nhập để báo cáo tài liệu!");
    return;
  }

  const reason = prompt("Nhập lý do báo cáo tài liệu này:");
  if (!reason || !reason.trim()) return;

  const docs = JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "[]");
  const doc = docs.find(item => item.id === docId);
  const reports = JSON.parse(localStorage.getItem(STORAGE_KEYS.reports) || "[]");

  reports.unshift({
    id: Date.now(),
    docId,
    docTitle: doc ? doc.title : `Tài liệu #${docId}`,
    reason: reason.trim(),
    status: "open"
  });

  localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
  alert("Đã gửi báo cáo tới bộ phận kiểm duyệt!");
}

function renderDocs() {
  const user = getCurrentUser();
  const role = getRole();

  const keyword = document.getElementById("search-input").value.trim().toLowerCase();
  const topic = document.getElementById("topic-filter").value;
  const sort = document.getElementById("sort-select").value;

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]");
  let docs = JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "[]");

  docs = docs.filter(doc => {
    if (role === "moderator") return true;
    if (role === "guest") return doc.status === "approved" && doc.visibility === "Public";
    if (doc.status !== "approved" && doc.author !== user.name) return false;
    if (doc.visibility === "Only Me") return doc.author === user.name;
    return true;
  });

  if (keyword) {
    docs = docs.filter(
      doc =>
        doc.title.toLowerCase().includes(keyword) ||
        doc.author.toLowerCase().includes(keyword)
    );
  }

  if (topic !== "all") {
    docs = docs.filter(doc => doc.topic === topic);
  }

  if (sort === "downloads") {
    docs.sort((a, b) => b.downloads - a.downloads);
  } else if (sort === "title") {
    docs.sort((a, b) => a.title.localeCompare(b.title, "vi"));
  } else {
    docs.sort((a, b) => b.createdAt - a.createdAt);
  }

  const listEl = document.getElementById("doc-list");
  if (docs.length === 0) {
    listEl.innerHTML = `<p class="goi-y">Không tìm thấy tài liệu phù hợp.</p>`;
    return;
  }

  listEl.innerHTML = docs
    .map(doc => {
      const isSaved = saved.includes(doc.id);
      return `
        <article class="the-tai-lieu">
          <div>
            <span class="nhan-nho">${doc.topic} · ${doc.visibility}</span>
            <span class="nhan-nho ${doc.status}">${doc.status}</span>
            <h3>${doc.title}</h3>
            <p>${doc.description || ""}</p>
            <div class="thong-tin-phu">
              <span>Tác giả: ${doc.author}</span>
              <span>⬇ ${doc.downloads} lượt tải</span>
            </div>
          </div>
          <div class="nhom-nut">
            <button type="button" class="nut-chinh" onclick="downloadDoc(${doc.id})">Mở / Tải</button>
            <button type="button" class="nut-phu" onclick="toggleSaveDoc(${doc.id})">${isSaved ? "Đã lưu" : "Lưu"}</button>
            <button type="button" class="nut-canh-bao" onclick="reportDoc(${doc.id})">Báo cáo</button>
          </div>
        </article>
      `;
    })
    .join("");
}

initDocsData();
renderHeader();
renderDocs();