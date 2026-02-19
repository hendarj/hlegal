import Swiper from 'swiper';
import { Pagination, Autoplay } from 'swiper/modules';

import Popup from './popup';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

import '../scss/style.scss';

(() => {
  const nav = document.querySelector('.header__nav');

  document
    .querySelector('.header__box-burger')
    ?.addEventListener('click', () => {
      nav.classList.add('active');
    });

  document
    .querySelector('.header__nav-close')
    ?.addEventListener('click', () => {
      nav.classList.remove('active');
    });
})();

(() => {
  const tabs = document.querySelectorAll('.tabs__links-item');
  const content = document.querySelectorAll('.tabs__content-item');

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach((tab) => {
        tab.classList.remove('active');
      });

      content.forEach((item) => {
        item.classList.remove('active');
      });

      tabs[index].classList.add('active');
      content[index].classList.add('active');
    });
  });
})();

window.addEventListener('load', () => {
  document.querySelector('.header__nav')
    .classList.add('is-ready');
});

(() => {
  const teamSwiper = document.querySelector('.team__swiper');

  if (!teamSwiper) return;

  const swiper = new Swiper('.team__swiper', {
    modules: [Pagination, Autoplay],

    loop: true,
    autoplay: {
      delay: 6000,
    },

    spaceBetween: 30,

    pagination: {
      el: '.swiper-pagination',
    },
  });
})();

(() => {
  const headerAddress = document.querySelector('.btn-primary');

  if (!headerAddress) return;

  const myPopup = new Popup({
    id: 'my-popup',
    title: 'My First Popup',
    content: `
        An example popup.
        Supports multiple lines.`,
  });

  headerAddress.addEventListener('click', () => {
    myPopup.show();
  });
})();

// header.js або script.js
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


const animatedElements = document.querySelectorAll('.service-page__hero, .service-page__list');

function handleScroll() {
  const triggerBottom = window.innerHeight * 0.9;

  animatedElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < triggerBottom) {
      el.classList.add('is-visible');
    }
  });
}

window.addEventListener('scroll', handleScroll);

handleScroll();


