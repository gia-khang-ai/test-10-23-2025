// Toggle between Login and Register with ARIA sync and basic validation
(function(){
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const panelLogin = document.getElementById('login-panel');
  const panelRegister = document.getElementById('register-panel');

  function setActive(which){
    const isLogin = which === 'login';

    // Tabs state
    tabLogin.classList.toggle('is-active', isLogin);
    tabRegister.classList.toggle('is-active', !isLogin);
    tabLogin.setAttribute('aria-selected', String(isLogin));
    tabRegister.setAttribute('aria-selected', String(!isLogin));

    // Panels state
    panelLogin.hidden = !isLogin;
    panelRegister.hidden = isLogin;
    panelLogin.classList.toggle('is-active', isLogin);
    panelRegister.classList.toggle('is-active', !isLogin);

    // Focus first input for convenience
    const firstInput = (isLogin ? panelLogin : panelRegister).querySelector('input');
    if(firstInput){ firstInput.focus(); }
  }

  tabLogin.addEventListener('click', () => setActive('login'));
  tabRegister.addEventListener('click', () => setActive('register'));

  // Allow arrow keys to switch tabs
  [tabLogin, tabRegister].forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        const next = el === tabLogin ? tabRegister : tabLogin;
        next.focus();
        next.click();
      }
    });
  });

  // Inline links to switch panels
  document.querySelectorAll('[data-switch-to]')?.forEach((btn) => {
    btn.addEventListener('click', () => setActive(btn.getAttribute('data-switch-to')));
  });

  // Basic validation helpers
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateLogin(){
    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    if(!emailRe.test(email.value.trim())){ email.focus(); return { ok:false, msg:'Email không hợp lệ' }; }
    if((password.value || '').length < 6){ password.focus(); return { ok:false, msg:'Mật khẩu tối thiểu 6 ký tự' }; }
    return { ok:true };
  }

  function validateRegister(){
    const name = document.getElementById('register-name');
    const email = document.getElementById('register-email');
    const pass = document.getElementById('register-password');
    const pass2 = document.getElementById('register-password-confirm');
    if(name.value.trim().length < 2){ name.focus(); return { ok:false, msg:'Vui lòng nhập họ tên' }; }
    if(!emailRe.test(email.value.trim())){ email.focus(); return { ok:false, msg:'Email không hợp lệ' }; }
    if((pass.value || '').length < 6){ pass.focus(); return { ok:false, msg:'Mật khẩu tối thiểu 6 ký tự' }; }
    if(pass.value !== pass2.value){ pass2.focus(); return { ok:false, msg:'Mật khẩu nhập lại không khớp' }; }
    return { ok:true };
  }

  panelLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = validateLogin();
    if(!v.ok){ alert(v.msg); return; }
    // Demo: replace with real submit
    alert('Đăng nhập thành công (demo)');
  });

  panelRegister.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = validateRegister();
    if(!v.ok){ alert(v.msg); return; }
    alert('Tạo tài khoản thành công (demo)');
    setActive('login');
  });

  // Initialize default state
  setActive('login');
})();


