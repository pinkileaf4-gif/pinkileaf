// ============================
// PinkiLeaf Books - Auth System
// ============================

// ===== Get Elements =====
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const toggleText = document.getElementById("toggleText");

// ===== Toggle Between Login & Signup =====
if (toggleText) {
  toggleText.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.classList.toggle("hidden");
    signupForm.classList.toggle("hidden");

    if (signupForm.classList.contains("hidden")) {
      formTitle.textContent = "Welcome Back";
      formSubtitle.textContent = "Login to your account";
      toggleText.innerHTML = `Don't have an account? <a href="#" class="link">Sign up</a>`;
    } else {
      formTitle.textContent = "Create Account";
      formSubtitle.textContent = "Join PinkiLeaf Books";
      toggleText.innerHTML = `Already have an account? <a href="#" class="link">Login</a>`;
    }
  });
}

// ===== Save User Data =====
function saveUser(user) {
  let users = JSON.parse(localStorage.getItem("pinki_users")) || [];
  // Check if email already exists
  if (users.some((u) => u.email === user.email)) {
    alert("This email is already registered. Please login!");
    return false;
  }
  users.push(user);
  localStorage.setItem("pinki_users", JSON.stringify(users));
  return true;
}

// ===== Signup Handler =====
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
      alert("All fields are required!");
      return;
    }

    if (saveUser({ name, email, password })) {
      alert("🎉 Account created successfully! Please login.");
      signupForm.reset();
      signupForm.classList.add("hidden");
      loginForm.classList.remove("hidden");
      
      // Update UI elements
      formTitle.textContent = "Welcome Back";
      formSubtitle.textContent = "Login to your account";
      toggleText.innerHTML = `Don't have an account? <a href="#" class="link">Sign up</a>`;
    }
  });
}

// ===== Login Handler =====
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("pinki_users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      alert("❌ Invalid email or password!");
      return;
    }

    // Save session
    localStorage.setItem("pinki_logged_in", JSON.stringify(user));
    alert(`Welcome back, ${user.name}! 🌸`);
    window.location.href = "index.html";
  });
}

// ===== Auto Redirect Logged-in Users =====
if (window.location.pathname.includes("login.html")) {
  const loggedInUser = JSON.parse(localStorage.getItem("pinki_logged_in"));
  if (loggedInUser) {
    // If already logged in → go to home
    window.location.href = "index.html";
  }
}

// ================= PROFILE PAGE HANDLING =================
document.addEventListener("DOMContentLoaded", () => {
  const profileForm = document.getElementById("profileForm");
  const nameInput = document.getElementById("profileName");
  const emailInput = document.getElementById("profileEmail");

  if (profileForm && nameInput && emailInput) {
    // Check if user is logged in
    let loggedInUser = JSON.parse(localStorage.getItem("pinki_logged_in"));

    if (!loggedInUser) {
      alert("Please log in first!");
      window.location.href = "login.html";
      return;
    }

    // Pre-fill form
    nameInput.value = loggedInUser.name || "";
    emailInput.value = loggedInUser.email || "";

    // Save profile changes
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();

      loggedInUser.name = nameInput.value.trim();
      loggedInUser.email = emailInput.value.trim();

      localStorage.setItem("pinki_logged_in", JSON.stringify(loggedInUser));

      // Update navbar welcome text instantly if available
      const welcomeUser = document.getElementById("welcomeUser");
      if (welcomeUser) {
        welcomeUser.textContent = `Welcome, ${loggedInUser.name} 🌸`;
      }

      alert("Profile updated successfully ✅");
    });
  }
});
