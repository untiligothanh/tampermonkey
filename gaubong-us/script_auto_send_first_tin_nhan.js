// ==UserScript==
// @name         Script auto send fist tin nhắn gấu bông
// @namespace    http://tampermonkey.net/
// @version      1.0.5
// @description  try to take over the world!
// @author       You
// @match        https://gaubong.us/users/online/nu*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=gaubong.us
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_auto_send_first_tin_nhan.js?a=1
// @updateURL    https://raw.githubusercontent.com/untiligothanh/tampermonkey/refs/heads/main/gaubong-us/script_auto_send_first_tin_nhan.js?a=1

// ==/UserScript==

(function() {
    'use strict';
    /**
     pls config window.msgGauBong
     example: window.msgGauBong="Hi em, anh đang tò mò muốn biết em tìm mối quan hệ như nào. Anh tìm mối quan hệ bạn tình kín đáo <3 <3"
     **/

    setInterval(async function () {
        window.handlerAlert = function(str) {
            if(str.trim() !== "Vui lòng chát chậm lại, sau 3 giây!"
            ){
                const cancelIcon = document.querySelector(".icon-cancel-circled.text-red.cursor-pointer");
                cancelIcon.click();
            }
        }
        const cancelBnt = document.getElementsByClassName('icon-cancel-1 text-red')[0];


        const checkTonTaiItNhat1TinNhan = document.getElementsByClassName('flex mb-2 justify-end');
        if( checkTonTaiItNhat1TinNhan.length >0 ){
            console.log("Đã tồn tại ít nhất 1 tin nhắn, bỏ qua gửi tin nhắn");
            await new Promise(resolve => setTimeout(resolve, 500));
            cancelBnt.click()
            return;
        }

        const emailInput = document.getElementById("mail_write_comment");
        const idUser = extractUserIdFromAvatar();

        if (emailInput.value.trim() === "") {
            emailInput.value = window.msgGauBong; // Thay giá trị phù hợp ở đây
        }

        const data = {
            id: idUser,
            text: window.msgGauBong
        };
        const urlEncodedBody = Object.keys(data)
            .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
            .join('&');

        fetch("https://gaubong.us/api/mail/write/send", {
            "headers": {
                "accept": "application/json, text/plain, */*",
                "accept-language": "vi,en;q=0.9,vi-VN;q=0.8,ko-KR;q=0.7,ko;q=0.6,en-GB;q=0.5,fr-FR;q=0.4,fr;q=0.3,en-US;q=0.2",
                "cache-control": "no-cache",
                "content-type": "application/x-www-form-urlencoded",
                "pragma": "no-cache",
                "sec-ch-ua": "\"Google Chrome\";v=\"141\", \"Not?A_Brand\";v=\"8\", \"Chromium\";v=\"141\"",
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": "\"Windows\"",
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-origin",
                "x-csrf-token": "6395ad9c0bf790263df48392ba837371"
            },
            "referrer": "https://gaubong.us/users/online?type=nu&page=2",
            "body": urlEncodedBody,
            "method": "POST",
            "mode": "cors",
            "credentials": "include"
        });
        cancelBnt.click()
    }, 700);

    function extractUserIdFromAvatar() {
        // 1. Chạy querySelector để lấy về phần tử <img>
        const selector = 'div.relative.card-body.h-full.overflow-y-auto.pt-2 > div > div.text-center.my-3 > div > div.card-body.rounded-t-md.p-2.bg-list.flex > div.flex-none.mr-1 > span > img';
        const imgElement = document.querySelector(selector);

        // Kiểm tra xem phần tử có tồn tại không
        if (imgElement) {
            // 2. Lấy giá trị của thuộc tính 'src'
            const src = imgElement.getAttribute('src');

            // 3. Sử dụng Regular Expression để trích xuất chuỗi số
            // Biểu thức /\/(\d+)\.png/ bắt lấy chuỗi số (\d+) đứng trước .png
            const match = src.match(/\/(\d+)\.png/);

            // 4. Nếu tìm thấy, trả về nhóm bắt được đầu tiên (ID)
            if (match && match.length > 1) {
                return match[1];
            }
        }

        // Trả về null nếu phần tử không tìm thấy hoặc src không hợp lệ
        return null;
    }

    // Your code here...
})();