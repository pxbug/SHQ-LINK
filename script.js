document.addEventListener('DOMContentLoaded', () => {
    const jumpBtn = document.getElementById('jumpBtn');
    const targetUrl = "http://111.173.106.108:8849/"; // 替换为你要跳转的URL
    
    // 点击图标跳转
    jumpBtn.addEventListener('click', () => {
        window.open(targetUrl, '_blank');
    });

    // 关于弹窗
    const aboutBtn = document.getElementById('aboutBtn');
    const aboutModal = document.getElementById('aboutModal');
    const modalClose = document.getElementById('modalClose');

    // 联系弹窗
    const contactBtn = document.getElementById('contactBtn');
    const contactModal = document.getElementById('contactModal');
    const contactModalClose = document.getElementById('contactModalClose');

    // 打开弹窗函数
    const openModal = (modal) => {
        modal.classList.add('active');
        setTimeout(() => {
            modal.querySelector('.modal-content').style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'translateY(0)';
        }, 10);
    };

    // 关闭弹窗函数
    const closeModal = (modal) => {
        modal.querySelector('.modal-content').style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'translateY(20px)';
        setTimeout(() => {
            modal.classList.remove('active');
        }, 300);
    };

    // 关于按钮点击事件
    aboutBtn.addEventListener('click', () => openModal(aboutModal));
    modalClose.addEventListener('click', () => closeModal(aboutModal));
    aboutModal.addEventListener('click', (e) => {
        if (e.target === aboutModal) closeModal(aboutModal);
    });

    // 联系按钮点击事件
    contactBtn.addEventListener('click', () => openModal(contactModal));
    contactModalClose.addEventListener('click', () => closeModal(contactModal));
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) closeModal(contactModal);
    });
}); 