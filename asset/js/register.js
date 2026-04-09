(function () {
  var formEl = document.getElementById("registerForm");
  if (!formEl) {
    return;
  }

  formEl.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = document.getElementById("username");
    var email = document.getElementById("email");
    var password = document.getElementById("password");
    var confirmPassword = document.getElementById("confirmPassword");

    var u = username ? username.value.trim() : "";
    var em = email ? email.value.trim() : "";
    var pw = password ? password.value : "";
    var cpw = confirmPassword ? confirmPassword.value : "";

    if (!u || !em || !pw) {
      alert("Vui lòng điền đủ tên đăng nhập, email và mật khẩu.");
      return;
    }

    var lowerCaseLetter = /[a-z]/g;
    var upperCaseLetter = /[A-Z]/g;
    var numbers = /[0-9]/g;

    if (u.length < 6) {
      alert("Tên đăng nhập ít nhất 6 ký tự.");
      return;
    }
    if (pw.length < 8) {
      alert("Mật khẩu ít nhất 8 ký tự.");
      return;
    }
    if (!pw.match(lowerCaseLetter)) {
      alert("Mật khẩu cần có ít nhất 1 chữ thường.");
      return;
    }
    if (!pw.match(upperCaseLetter)) {
      alert("Mật khẩu cần có ít nhất 1 chữ hoa.");
      return;
    }
    if (!pw.match(numbers)) {
      alert("Mật khẩu cần có ít nhất 1 chữ số.");
      return;
    }
    if (cpw !== pw) {
      alert("Xác nhận mật khẩu không khớp.");
      return;
    }

    var user = { username: u, email: em, password: pw };

    var users = JSON.parse(localStorage.getItem("users") || "[]");
    var dup = users.some(function (x) {
      return x.email === em;
    });
    if (dup) {
      alert("Email này đã được đăng ký.");
      return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công! Vui lòng đăng nhập.");
    location.href = "login.html";
  });
})();
