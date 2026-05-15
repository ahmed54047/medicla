let isLogin = false;
const btn = document.querySelector('button');
if (!isLogin) {
  btn.innerHTML = 'Login';
} else {
  btn.innerHTML = 'Book now';
}

btn.addEventListener('click', () => {
  if (!isLogin) {
    window.location.href = 'login.html';
  } else {
    window.location.href = '';
  }
});

let menuToggle = document.querySelector('.menu-toggle');
let nav = document.querySelector('header nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');

  if (nav.classList.contains('active')) {
    menuToggle.innerHTML = '✖';
  } else {
    menuToggle.innerHTML = '☰';
  }
});

// api to categories

let productsCont = document.querySelector('.categories-container');

let rr = new XMLHttpRequest();

rr.open('GET', 'https://dummyjson.com/recipes', true);

rr.onload = function () {
  if (rr.readyState === 4 && rr.status === 200) {
    let res = JSON.parse(rr.responseText);

    let recipes = res.recipes;

    productsCont.innerHTML = '';
    recipes.forEach((ele) => {
      productsCont.innerHTML += `
    <div class="col-md-3 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${ele.image}" class="card-img-top" alt="${ele.name}">
        <div class="card-body d-flex flex-column text-center">
          <h5 class="card-title">${ele.name}</h5>
          <button class="btn btn-success mt-auto">
            <i class="fa-solid fa-cart-flatbed"></i> Explore
          </button>
        </div>
      </div>
    </div>
  `;
    });
  }
};

rr.send();

let inputfname = document.querySelector('#fn');
let inputmail = document.querySelector('#mal');

let form = document.querySelector('form');

let nameRe = /^[A-Za-z]{3,22}$/;
let emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

inputfname.addEventListener('input', () => {
  if (nameRe.test(inputfname.value)) {
    console.log(' fristName :valid');
  } else {
    console.log(' invalid');
  }
});

inputmail.addEventListener('input', () => {
  if (emailRe.test(inputmail.value)) {
    console.log('valid');
  } else {
    console.log(' invalid');
  }
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
});
