// ==UserScript==
// @name         Script auto next page và click gửi tin nhắn gấu bông
// @namespace    http://tampermonkey.net/
// @version      1.0.3
// @description  try to take over the world!
// @author       You
// @match        https://gaubong.us/users/online/nu*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=gaubong.us
// @grant        none
// @require      https://cdn.jsdelivr.net/npm/simple-notify/dist/simple-notify.min.js
// @downloadURL  https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_auto_next_page_va_click_gui_tin_nhan.js?a=1
// @updateURL    https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_auto_next_page_va_click_gui_tin_nhan.js?a=1
// ==/UserScript==

(function () {
    'use strict';
    const IdBypass = ['1140814']

    async function processPage() {
        const buttons = document.querySelectorAll('button.btn.btn-dark.icon-mail');

        for (const button of buttons) {
            while (document.getElementsByClassName('card bg-default fixed top-0 bottom-0 left-0 right-0 m-auto max-w-2xl z-50').length>0) {
                console.log('Đã tồn tại #messenger_box, đợi 5 giây...');
                await new Promise(resolve => setTimeout(resolve, 3500));
            }

            console.log('Không thấy #messenger_box, click button...');
            const userid = button.getAttribute('getid');
            if( IdBypass.includes(userid) ){
                console.log(`Bỏ qua người dùng có ID: ${userid}`);
                continue; // Bỏ qua người dùng này
            }
            button.click();

            // Đợi 1s sau mỗi click
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        console.log('Đã xử lý xong trang, kiểm tra nút chuyển trang...');
        goToNextPageOrRestart();
    }

    function goToNextPageOrRestart() {
        const size = document.getElementsByClassName('Control Control-active').length;
        if( size <2 ){
            navigatePage(false)
        }else {
            navigatePage(true)
        }
        setTimeout(() => {
            processPage();
        }, 3000);
    };

    function navigatePage(hasNext) {
        const currentUrl = document.location.href;

        try {
            const url = new URL(currentUrl);
            const params = url.searchParams;

            // Lấy giá trị 'page' hiện tại. Mặc định là '1' nếu không có.
            const currentPage = parseInt(params.get('page')) || 1;

            let targetPage;

            if (hasNext === true) {
                // Nếu có trang tiếp theo, tăng số trang lên 1
                targetPage = currentPage + 1;
            } else {
                // Nếu không có trang tiếp theo (false), luôn chuyển về trang 1
                targetPage = 1;
            }

            // Đặt giá trị mới cho tham số 'page'
            params.set('page', targetPage);

            const newUrl = url.toString();

            console.log(`Trang hiện tại: ${currentPage}`);
            console.log(`Logic điều hướng (hasNext): ${hasNext}`);
            console.log(`Trang đích: ${targetPage}`);
            console.log(`Đang điều hướng đến: ${newUrl}`);

            // Điều hướng trình duyệt đến URL mới
            window.location.href = newUrl;

        } catch (e) {
            console.error("Lỗi khi xử lý URL:", e);
        }
    }


    setTimeout(() => {
        processPage();
    }, 3000);

})();