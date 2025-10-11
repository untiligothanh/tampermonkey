// ==UserScript==
// @name         Thêm nút "Xoá tất cả"
// @namespace    http://tampermonkey.net/
// @version      0.2
// @description  Thêm một nút để xóa tất cả các mục cùng một lúc.
// @author       Gemini
// @match        https://gaubong.us/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=gaubong.us
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_button_xoa_all_msg.js?a=1
// @updateURL    https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_button_xoa_all_msg.js?a=1
// ==/UserScript==

(function() {
    'use strict';

    // --- 1. Tạo nút "Xoá tất cả" và thêm vào trang ---
    const deleteAllButton = document.createElement('button');
    deleteAllButton.textContent = '🔥 Xoá Tất Cả';

    // Style cho nút để luôn nổi bật ở góc màn hình
    Object.assign(deleteAllButton.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: '9999',
        padding: '10px 20px',
        backgroundColor: '#dc3545', // Màu đỏ
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    });

    document.body.appendChild(deleteAllButton);

    // --- 2. Định nghĩa hàm xử lý khi click vào nút ---
    const handleDeleteAll = async () => {
        // Tìm tất cả các link xoá trên trang
        const deleteLinks = document.querySelectorAll('a[href^="/mail/del/user/?id="]');

        if (deleteLinks.length === 0) {
            alert('Không tìm thấy mục nào để xoá.');
            return;
        }



        // Vô hiệu hoá nút và cập nhật text để người dùng biết đang xử lý
        deleteAllButton.disabled = true;
        deleteAllButton.textContent = 'Đang xử lý...';

        let successCount = 0;
        let errorCount = 0;

        // Tạo một mảng các "lời hứa" (Promise) để thực hiện các yêu cầu API song song
        const deletePromises = Array.from(deleteLinks).map(link => {
            const originalHref = link.getAttribute('href');
            const apiUrl = `https://gaubong.us${originalHref}`;
            const csrfToken = document.querySelector('input[name="csrf_token"]') ? document.querySelector('input[name="csrf_token"]').value : 'null';

            const boundary = `----WebKitFormBoundary${Math.random().toString(16).substr(2)}`;
            let requestBody = '';
            requestBody += `--${boundary}\r\n`;
            requestBody += `Content-Disposition: form-data; name="submit"\r\n\r\nXóa\r\n`;
            requestBody += `--${boundary}\r\n`;
            requestBody += `Content-Disposition: form-data; name="csrf_token"\r\n\r\n${csrfToken}\r\n`;
            requestBody += `--${boundary}--\r\n`;

            // Trả về một promise của fetch
            return fetch(apiUrl, {
                "headers": {
                    "content-type": `multipart/form-data; boundary=${boundary}`,
                    "pragma": "no-cache",
                    "x-requested-with": "XMLHttpRequest"
                },
                "referrer": apiUrl,
                "body": requestBody,
                "method": "POST",
                "mode": "cors",
                "credentials": "include"
            }).then(response => {
                if (response.ok) {
                    successCount++;
                    // Ẩn mục đã xoá thành công khỏi giao diện
                    link.parentElement.style.display = 'none';
                } else {
                    errorCount++;
                }
            }).catch(() => {
                errorCount++;
            });
        });

        // Chờ cho tất cả các yêu cầu API hoàn thành
        await Promise.all(deletePromises);

        // Thông báo kết quả cuối cùng
        alert(`Hoàn tất!
- Xoá thành công: ${successCount}
- Thất bại: ${errorCount}`);

        // Kích hoạt lại nút
        deleteAllButton.disabled = false;
        deleteAllButton.textContent = '🔥 Xoá Tất Cả';

        // Tùy chọn: Tải lại trang sau khi hoàn tất
        window.location.reload();
    };

    // --- 3. Gán sự kiện click cho nút ---
    deleteAllButton.addEventListener('click', handleDeleteAll);

})();