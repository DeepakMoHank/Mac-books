// Global State
let zIndexCounter = 100;
let isAdmin = false;

// Update clock
function updateClock() {
    const clockElement = document.getElementById('clock');
    const now = new Date();
    const options = { weekday: 'short', hour: 'numeric', minute: '2-digit' };
    clockElement.textContent = now.toLocaleTimeString('en-US', options).replace(',', '');
}
setInterval(updateClock, 1000);
updateClock();

// Modal Elements
const modalOverlay = document.getElementById('modal-overlay');
const loginModal = document.getElementById('login-modal');
const uploadModal = document.getElementById('upload-modal');
const adminPassInput = document.getElementById('admin-pass');
const roleIndicator = document.getElementById('role-indicator');

// Toggle Role (Mock Admin Authentication)
roleIndicator.addEventListener('click', () => {
    if (isAdmin) {
        // Toggle OFF admin mode
        isAdmin = false;
        roleIndicator.textContent = 'Student Mode';
        roleIndicator.style.color = '';
        refreshCurrentWindows();
    } else {
        // Show Login Modal
        openModal(loginModal);
    }
});

function openModal(modalEl) {
    modalOverlay.classList.remove('hidden');
    modalEl.classList.remove('hidden');
    if (modalEl === loginModal) {
        adminPassInput.value = '';
        setTimeout(() => adminPassInput.focus(), 100);
    }
}

function closeModal() {
    modalOverlay.classList.add('hidden');
    loginModal.classList.add('hidden');
    uploadModal.classList.add('hidden');
}

// Close listeners
document.querySelectorAll('.modal-close, .btn-cancel').forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// Admin Login Submit
document.getElementById('btn-login-submit').addEventListener('click', () => {
    if (adminPassInput.value === 'admin123' || adminPassInput.value !== '') {
        isAdmin = true;
        roleIndicator.textContent = 'Admin Mode (Active)';
        roleIndicator.style.color = '#ff5f56';
        closeModal();
        refreshCurrentWindows();
    } else {
        alert("Please enter a password (any password works for demo)");
    }
});

// Upload Submit
document.getElementById('btn-upload-submit').addEventListener('click', () => {
    alert("Resource uploaded successfully! (Mock Action)");
    closeModal();
});

// Helper to refresh all windows when role changes
function refreshCurrentWindows() {
    const windows = document.querySelectorAll('.mac-window');
    windows.forEach(win => {
        // re-render the active folder
        const activeSidebarItem = win.querySelector('.sidebar-item.active');
        if (activeSidebarItem) {
            let path = activeSidebarItem.getAttribute('data-path');
            if (path === 'root') path = 'semesters';
            renderFolder(win, path);
        }
    });
}

// Dock functionality
const finderDockIcon = document.querySelector('.dock-item[data-app="finder"]');
const windowContainer = document.getElementById('window-container');

finderDockIcon.addEventListener('click', () => {
    openFinderWindow('semesters');
});

// Window Management
function createMacWindow() {
    const template = document.getElementById('finder-window-template');
    const windowNode = template.content.cloneNode(true);
    const win = windowNode.querySelector('.mac-window');
    
    win.style.zIndex = ++zIndexCounter;
    
    // Positioning slightly offset for new windows
    const existingWins = document.querySelectorAll('.mac-window');
    const offset = existingWins.length * 20 + 50;
    win.style.top = `${offset}px`;
    win.style.left = `${offset + 100}px`;

    // Make window draggable
    makeDraggable(win);

    // Bring to front on click
    win.addEventListener('mousedown', () => {
        win.style.zIndex = ++zIndexCounter;
    });

    // Close button
    win.querySelector('.control-btn.close').addEventListener('click', () => {
        win.remove();
        // Update dock dot
        if (document.querySelectorAll('.mac-window').length === 0) {
            document.querySelector('.dock-item[data-app="finder"] .dot').classList.remove('active');
        }
    });

    windowContainer.appendChild(win);
    document.querySelector('.dock-item[data-app="finder"] .dot').classList.add('active');
    
    return win;
}

function makeDraggable(win) {
    const titleBar = win.querySelector('.title-bar');
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    titleBar.addEventListener('mousedown', (e) => {
        if (e.target.closest('.window-controls') || e.target.closest('.window-actions')) return;
        
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        initialLeft = win.offsetLeft;
        initialTop = win.offsetTop;
        
        win.style.transition = 'none'; // Disable transition while dragging
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        
        win.style.left = `${initialLeft + dx}px`;
        win.style.top = `${initialTop + dy}px`;
    });

    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            win.style.transition = ''; // Re-enable transition if any
        }
    });
}

// Finder Logic
function openFinderWindow(startPath = 'semesters') {
    const win = createMacWindow();
    renderFolder(win, startPath);

    // Sidebar navigation
    win.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', () => {
            win.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            let path = item.getAttribute('data-path');
            if (path === 'root') path = 'semesters'; // maps home to semesters
            renderFolder(win, path);
        });
    });
}

function renderFolder(win, folderId) {
    const folderData = fileSystem[folderId];
    if (!folderData || folderData.type !== 'folder') return;

    // Update title
    win.querySelector('.window-title').textContent = folderData.name;
    win.querySelector('.breadcrumb').textContent = folderData.name;
    win.querySelector('.folder-title').textContent = folderData.name;

    const fileGrid = win.querySelector('.file-grid');
    fileGrid.innerHTML = ''; // clear current

    // Render children
    folderData.children.forEach(childId => {
        const itemData = fileSystem[childId];
        if (!itemData) return;

        const el = document.createElement('div');
        el.className = 'file-item';
        
        let iconHtml = '';
        if (itemData.type === 'folder') {
            iconHtml = `<i class="ph-fill ph-folder file-icon"></i>`;
        } else if (itemData.ext === 'pdf') {
            iconHtml = `<i class="ph-fill ph-file-pdf file-icon pdf"></i>`;
        } else if (itemData.ext === 'video') {
            iconHtml = `<i class="ph-fill ph-file-video file-icon video"></i>`;
        } else {
            iconHtml = `<i class="ph-fill ph-file file-icon"></i>`;
        }

        el.innerHTML = `
            ${iconHtml}
            <span class="file-name" title="${itemData.name}">${itemData.name}</span>
        `;

        // Interaction
        el.addEventListener('click', (e) => {
            // Deselect others in this window
            win.querySelectorAll('.file-item').forEach(item => item.classList.remove('selected'));
            el.classList.add('selected');
        });

        el.addEventListener('dblclick', () => {
            if (itemData.type === 'folder') {
                renderFolder(win, childId);
            } else {
                // Open file preview
                openFilePreview(itemData);
            }
        });

        fileGrid.appendChild(el);
    });

    // If Admin mode, inject "Upload" button at the end
    // If Student mode, inject "Suggest" button at the end
    const uploadEl = document.createElement('div');
    uploadEl.className = 'file-item';
    
    if (isAdmin) {
        uploadEl.innerHTML = `
            <i class="ph-fill ph-plus-circle file-icon" style="color: #4CAF50;"></i>
            <span class="file-name">Upload Resource</span>
        `;
        uploadEl.addEventListener('click', () => {
            document.getElementById('upload-modal-title').textContent = "Upload Resource";
            document.getElementById('upload-modal-desc').textContent = "Add a new file to " + folderData.name;
            document.getElementById('btn-upload-submit').textContent = "Upload";
            openModal(uploadModal);
        });
    } else {
        uploadEl.innerHTML = `
            <i class="ph-fill ph-paper-plane-tilt file-icon" style="color: #FF9800;"></i>
            <span class="file-name">Suggest Resource</span>
        `;
        uploadEl.addEventListener('click', () => {
            document.getElementById('upload-modal-title').textContent = "Suggest Resource";
            document.getElementById('upload-modal-desc').textContent = "Submit a file for Admin approval.";
            document.getElementById('btn-upload-submit').textContent = "Submit for Review";
            openModal(uploadModal);
        });
    }
    
    fileGrid.appendChild(uploadEl);
}

function openFilePreview(file) {
    alert(`Opening ${file.name}... \n(In a real app, this would show the PDF or Video)`);
}

// Init automatically open a finder window for wow factor
setTimeout(() => {
    openFinderWindow('semesters');
}, 500);
