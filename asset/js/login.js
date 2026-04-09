(function () {
  var formEl = document.getElementById("loginForm");
  if (!formEl) {
    return;
  }

  formEl.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!localStorage.getItem("users")) {
      alert("Chưa có tài khoản. Vui lòng đăng ký ở trang Đăng ký.");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users") || "[]");

    var emailEl = document.getElementById("email");
    var passwordEl = document.getElementById("password");
    if (!emailEl || !passwordEl) {
      return;
    }

    var email = emailEl.value.trim();
    var password = passwordEl.value.trim();

    var existingUser = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      location.href = "index.html";
    } else {
      alert("Email hoặc mật khẩu không đúng.");
    }
  });
})();
