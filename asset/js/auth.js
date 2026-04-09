
(function () {
  var authLink = document.getElementById("auth-link");
  if (!authLink) {
    return;
  }

  var raw = localStorage.getItem("currentUser");
  var user = raw ? JSON.parse(raw) : null;

  if (user) {
    var name = user.username || user.name || user.email || "Bạn";
    authLink.textContent = "Xin chào, " + name;
    authLink.href = "#";
    authLink.onclick = function (e) {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      location.href = "index.html";
    };
  } else {
    authLink.textContent = "Đăng nhập";
    authLink.href = "login.html";
    authLink.onclick = null;
  }
})();
