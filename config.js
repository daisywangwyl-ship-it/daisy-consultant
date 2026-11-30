/* ============================================================
   你只需要修改這一個檔案裡的「LINE 連結」
   ============================================================

   【要改的地方】把下面引號裡的網址，換成你自己的 LINE 加好友連結。
   範例：https://line.me/ti/p/~abc123
        https://lin.ee/xxxxxxx

   【QR code 圖片】不需要改這個檔案。
   請把你的 LINE QR code 圖片存成 line-qr.png，
   放在和 index.html 同一個資料夾（最外層）即可。
*/

window.SITE = {
  lineUrl: "https://line.me/ti/p/074lZsAe54"
};

/* ---------- 以下不用修改 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var links = document.querySelectorAll("[data-line]");
  for (var i = 0; i < links.length; i++) {
    links[i].href = window.SITE.lineUrl;
    links[i].target = "_blank";
    links[i].rel = "noopener";
  }
});
