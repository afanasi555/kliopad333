// script.js — navigation + simple demo requests + UI helpers
document.addEventListener('DOMContentLoaded', () => {
  // Buttons
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const btnGoRegister = document.getElementById('btn-go-register');
  const btnGoLogin = document.getElementById('btn-go-login');

  if (btnLogin) btnLogin.addEventListener('click', loginUser);
  if (btnRegister) btnRegister.addEventListener('click', registerUser);
  if (btnGoRegister) btnGoRegister.addEventListener('click', () => location.href = 'register.html');
  if (btnGoLogin) btnGoLogin.addEventListener('click', () => location.href = 'index.html');

  // Enter key to submit on inputs
  document.querySelectorAll('input').forEach(inp=>{
    inp.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        const page = document.querySelector('.page');
        if(page && page.dataset.page === 'login') loginUser();
        if(page && page.dataset.page === 'register') registerUser();
      }
    });
  });
});

function flashInput(el){
  if(!el) return;
  const parent = el.closest('.input-wrap') || el;
  parent.classList.add('shake');
  setTimeout(()=> parent.classList.remove('shake'), 420);
  if(navigator.vibrate) navigator.vibrate(40);
}

async function loginUser(){
  const loginEl = document.getElementById('login');
  const passEl = document.getElementById('password');
  if(!loginEl || !passEl) return;
  const login = loginEl.value.trim();
  const pass = passEl.value.trim();
  if(!login || !pass){ flashInput(loginEl); return; }

  // If backend exists, send request, otherwise demo fallback
  const url = CONFIG.apiBase + CONFIG.endpoints.login;
  try{
    const controller = new AbortController();
    const timeout = setTimeout(()=> controller.abort(), CONFIG.ui.loginTimeoutMs || 10000);
    const res = await fetch(url, {
      method:'POST',
      signal: controller.signal,
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ login, password: pass })
    });
    clearTimeout(timeout);
    if(!res.ok) throw new Error('server error');
    const data = await res.json();
    if(data && data.success){
      window.location.href = CONFIG.ui.redirectAfterLogin || 'feed.html';
    } else {
      alert(data?.message || 'Неверный логин/пароль');
      flashInput(loginEl);
    }
  }catch(e){
    console.warn('Login request failed:', e);
    // Demo fallback: proceed to feed for testing
    // window.location.href = CONFIG.ui.redirectAfterLogin || 'feed.html';
    alert('Сервер недоступен. Режим тестирования — вход разрешён.');
    window.location.href = CONFIG.ui.redirectAfterLogin || 'feed.html';
  }
}

async function registerUser(){
  const loginEl = document.getElementById('reg_login');
  const passEl = document.getElementById('reg_pass');
  if(!loginEl || !passEl) return;
  const login = loginEl.value.trim();
  const pass = passEl.value.trim();
  if(!login || !pass){ flashInput(loginEl); return; }

  const url = CONFIG.apiBase + CONFIG.endpoints.register;
  try{
    const res = await fetch(url, {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ login, password: pass })
    });
    if(!res.ok) throw new Error('server error');
    const data = await res.json();
    if(data && data.success){
      alert('Аккаунт создан');
      window.location.href = 'index.html';
    } else {
      alert(data?.message || 'Не удалось зарегистрироваться');
      flashInput(loginEl);
    }
  }catch(e){
    console.warn('Register failed:', e);
    alert('Сервер недоступен. (Тестовый режим) — аккаунт условно создан.');
    window.location.href = 'index.html';
  }
}
