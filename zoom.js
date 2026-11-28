// スクリーンショットをクリック（またはEnterキー）で拡大表示する。
// 閉じる：「閉じる」ボタン・背景のクリック・Escキー
(function () {
  var imgs = document.querySelectorAll(".shot img");
  if (!imgs.length || typeof HTMLDialogElement === "undefined") return;

  var viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "画像の拡大表示");
  viewer.innerHTML =
    '<img class="viewer__img" alt="">' +
    '<div class="viewer__bar"><span></span>' +
    '<button type="button" class="viewer__close">閉じる</button></div>';
  document.body.appendChild(viewer);
  var big = viewer.querySelector("img");
  var cap = viewer.querySelector("span");

  function open(img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var fc = img.closest("figure") && img.closest("figure").querySelector("figcaption");
    cap.textContent = fc ? fc.textContent : "";
    viewer.showModal();
  }

  imgs.forEach(function (img) {
    img.setAttribute("data-zoom", "");
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "拡大して見る：" + img.alt);
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
    });
  });
  viewer.querySelector("button").addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
})();
