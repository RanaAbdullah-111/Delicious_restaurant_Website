AOS.init();
const openBtn = document.querySelectorAll(".openSlider");
const slider = document.getElementById("videoSlider");
const closeBtn = document.getElementById("closeSlider");

openBtn.forEach(btn => {
  btn.addEventListener("click", () => {
    slider.classList.add("active");
  });
});

closeBtn.addEventListener("click", () => {
  slider.classList.remove("active");
});




  
  const filterLinks = document.querySelectorAll('.menu-ul a');
  const menuItems = document.querySelectorAll('.menu-1');
  const mainMenu = document.querySelector('#menu');
  const starters = document.querySelector('.menu-6');
  const salads2 = document.querySelector('.menu-7');
  const salads3 = document.querySelector('.menu-8');
  const salads = document.querySelector('.menu-4');
  const specialty = document.querySelector('.menu-2');
  const specialty2 = document.querySelector('.menu-5');
  const specialty3 = document.querySelector('.menu-9');

  filterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = e.target.getAttribute('data-filter');

      // Update active link styling
      filterLinks.forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');
      mainMenu.classList.add('menu-height');
      starters.classList.add('menu-66');
      salads.classList.add('menu-68');
      salads2.classList.add('menu-67');
      salads3.classList.add('menu-69');
      specialty.classList.add('menu-68');
      specialty2.classList.add('menu-67');
      specialty3.classList.add('menu-69');

      // Filter items
      menuItems.forEach(item => {
        if (filter === 'all') {
          item.classList.remove('hidden');
          mainMenu.classList.remove('menu-height');
          starters.classList.remove('menu-66');
          salads.classList.remove('menu-68');
          salads2.classList.remove('menu-67');
          salads3.classList.remove('menu-69');
          specialty.classList.remove('menu-68');
      specialty2.classList.remove('menu-67');
      specialty3.classList.remove('menu-69');

        } else {
          // Check if item has the class matching the filter
          if (item.classList.contains(filter)) {
            item.classList.remove('hidden');

          } else {
            item.classList.add('hidden');

          }
        }
      });
    });
  });
function setActive(element) {
    // 1. Remove 'active' class from all items
    document.querySelectorAll('.menu-item').forEach(item => {
      item.classList.remove('focus');
    });
    
    // 2. Add 'active' class to the clicked item
    element.classList.add('focus');
  }
  document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    // 1. Remove 'active' classes from all links and content
    document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active-link'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active-tab'));

    // 2. Add 'active' class to clicked link
    this.classList.add('active-link');

    // 3. Show the target content
    const targetId = this.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active-tab');

    // 4. Update the image
    const newImgSrc = this.getAttribute('data-img');
    document.getElementById('main-image').src = newImgSrc;
  });
});
function nav10(){
  let nav10 = document.getElementById("nav");
  nav10.classList.toggle("nav-10")
}