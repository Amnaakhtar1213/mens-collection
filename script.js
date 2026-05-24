const bar = document.getElementById("bars");
const nav = document.getElementById("navbar");
const close = document.getElementById("close");

bar.addEventListener("click", () => {
 navbar.classList.add("active");
})
close.addEventListener("click", () => {
  nav.classList.remove("active");
})



const mainImg = document.getElementById("main-tag");
const smallImg = document.querySelectorAll(".small-img");

smallImg[0].onclick = function(){
  mainImg.src = smallImg[0].src;
}
smallImg[1].onclick = function(){
  mainImg.src = smallImg[1].src;
}
smallImg[2].onclick = function(){
  mainImg.src= smallImg[2].src;
}
smallImg[3].onclick = function(){
  mainImg.src = smallImg[3].src;
}

// const products = document.querySelectorAll('.pro');

// products.forEach(product => {
//   product.addEventListener('click', () => {
//     const id = product.getAttribute('data-id');
//     window.location.href = `sproduct-${id}.html`;
//   });
// });