const STORAGE_KEY = 'gochoctap_moderation_state_v1';

const defaultState = {
    docs: [
        {
            id: 1,
            title: 'Sổ tay cá nhân chưa hoàn thiện',
            topic: 'Kỹ năng học tập',
            scope: 'Only Me',
            author: 'Học Viên A',
            status: 'pending'
        },
        {
            id: 2,
            title: 'Thiết kế ERD & Chuẩn hóa CSDL',
            topic: 'Cơ sở dữ liệu',
            scope: 'Public',
            author: 'Nguyễn Quỳnh',
            status: 'approved'
        },
        {
            id: 3,
            title: 'Giáo trình Cấu trúc dữ liệu',
            topic: 'Lập trình',
            scope: 'Public',
            author: 'Minh Anh',
            status: 'approved'
        },
        {
            id: 4,
            title: 'Tổng hợp công thức Toán cao cấp',
            topic: 'Toán học',
            scope: 'Public',
            author: 'Tuấn Phong',
            status: 'approved'
        }
    ],
    reports: [
        {
            id: 101,
            docId: 2,
            docTitle: 'Thiết kế ERD & Chuẩn hóa CSDL',
            reason: 'Cần cập nhật thêm ví dụ SQL',
            status: 'open'
        }
    ]
};

let state = loadState();
let currentFilter = 'all';

function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return cloneDefaultState();
        const parsed = JSON.parse(raw);
        const fallback = cloneDefaultState();
        return {
            docs: Array.isArray(parsed.docs) ? parsed.docs : fallback.docs,
            reports: Array.isArray(parsed.reports) ? parsed.reports : fallback.reports
        };
    } catch {
        return cloneDefaultState();
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
}

function handleDocAction(id, action) {
    const idx = state.docs.findIndex((d) => d.id === id);
    if (idx === -1) return;
    const doc = state.docs[idx];

    if (action === 'approve') {
        doc.status = 'approved';
        showToast(`Đã duyệt "${doc.title}"`);
    } else if (action === 'revise') {
        doc.status = 'revise';
        showToast(`Đã gửi yêu cầu sửa "${doc.title}"`);
    } else if (action === 'reject') {
        state.docs.splice(idx, 1);
        showToast(`Đã loại bỏ "${doc.title}"`);
    }

    saveState();
    render();
}

function handleReportAction(reportId, action) {
    const report = state.reports.find((r) => r.id === reportId);
    if (!report) return;

    if (action === 'dismiss') {
        report.status = 'resolved';
        showToast(`Đã bỏ qua báo cáo "${report.docTitle}"`);
    } else if (action === 'remove') {
        report.status = 'resolved';
        state.docs = state.docs.filter((d) => d.id !== report.docId);
        showToast(`Đã gỡ tài liệu "${report.docTitle}"`);
    }

    saveState();
    render();
}

function applyFilterVisibility() {
    const pendingSec = document.getElementById('section-pending');
    const reportsSec = document.getElementById('section-reports');

    pendingSec.style.display = currentFilter === 'reports' ? 'none' : '';
    reportsSec.style.display = currentFilter === 'pending' ? 'none' : '';
}

function render() {
    const pendingDocs = state.docs.filter((d) => d.status === 'pending');
    const approvedDocs = state.docs.filter((d) => d.status === 'approved');
    const openReports = state.reports.filter((r) => r.status === 'open');

    document.getElementById('stat-total').textContent = state.docs.length;
    document.getElementById('stat-pending').textContent = pendingDocs.length;
    document.getElementById('stat-approved').textContent = approvedDocs.length;
    document.getElementById('stat-reports').textContent = openReports.length;

    document.getElementById('pending-count').textContent = `${pendingDocs.length} mục`;
    document.getElementById('reports-count').textContent = `${openReports.length} mục`;

    const pendingList = document.getElementById('pending-list');
    if (!pendingDocs.length) {
        pendingList.innerHTML = '<div class="empty-box">Không còn tài liệu nào đang chờ duyệt.</div>';
    } else {
        pendingList.innerHTML = pendingDocs
            .map(
                (d) => `
        <article class="the-bai-viet">
          <h3>${d.title}</h3>
          <small>Chủ đề: ${d.topic} · Phạm vi: ${d.scope} · Tác giả: ${d.author}</small>
          <div class="hang-nut">
            <button type="button" class="nut-chinh" onclick="handleDocAction(${d.id}, 'approve')">Duyệt</button>
            <button type="button" onclick="handleDocAction(${d.id}, 'revise')">Yêu cầu sửa</button>
            <button type="button" onclick="handleDocAction(${d.id}, 'reject')">Loại bỏ</button>
          </div>
        </article>
      `
            )
            .join('');
    }

    const reportList = document.getElementById('report-list');
    if (!openReports.length) {
        reportList.innerHTML = '<div class="empty-box">Không còn báo cáo nào đang mở.</div>';
    } else {
        reportList.innerHTML = openReports
            .map(
                (r) => `
        <article class="the-bai-viet">
          <h3>${r.docTitle} <span class="badge-open">${r.status}</span></h3>
          <small>Lý do: ${r.reason}</small>
          <div class="hang-nut">
            <button type="button" onclick="handleReportAction(${r.id}, 'dismiss')">Bỏ qua báo cáo</button>
            <button type="button" class="nut-chinh" onclick="handleReportAction(${r.id}, 'remove')">Gỡ tài liệu</button>
          </div>
        </article>
      `
            )
            .join('');
    }

    applyFilterVisibility();
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        applyFilterVisibility();
    });
});

render();
```[cite: 6]