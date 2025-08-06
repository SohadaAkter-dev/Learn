$(function(){ 
  $('.global-slider').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:true,
    prevArrow:".two",
    nextArrow:".one", 
    centerMode:true,
    dots: false,
    centerPadding: "0px", 
    responsive: [
      {
          breakpoint: 999,
          settings: "slick"
      },
      {
          breakpoint: 768,
           settings: {
                  slidesToShow: 6,
                  slidesToScroll: 1,
                  infinite: true,
                  autoplay:false,
                  dots: false,
                  vertical:true,
              }
      }
  ]
  });
  $('.slider-details').slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:false, 
    dots: false,  
    centerPadding: "0px",
  });
 
})
window.onload = function(){
  var sliders = document.querySelector('.sliders'),
      layerOne = document.querySelector('.image1'),
      layerTwo = document.querySelector('.image2');
      layerThree = document.querySelector('.image3');
      layerFour = document.querySelector('.image4');
      layerFive = document.querySelector('.image5');
      layerSix = document.querySelector('.image6');

      sliders.addEventListener('mousemove', (e) => {
    var pageX = e.clientX,
        pageY = e.clientY;

    layerOne.style.transform = 'translateX('+ pageX/50 +'%) translateY('+ pageY/50 +'%)';
    layerTwo.style.transform = 'translateX(' + pageX/100 + '%) translateY(' + pageY/200 + '%)';
    layerThree.style.transform = 'translateX(' + pageX/100 + '%) translateY(' + pageY/200 + '%)';
    layerFour.style.transform = 'translateX(' + pageX/100 + '%) translateY(' + pageY/200 + '%)';
    layerFive.style.transform = 'translateX(' + pageX/100 + '%) translateY(' + pageY/200 + '%)';
    layerSix.style.transform = 'translateX(' + pageX/100 + '%) translateY(' + pageY/200 + '%)';

    // wrapper.style = 'background-position:' + pageX/200 + 'px center';
  });
} 
 


$('.counter').counterUp(
  {
      delay: 100,
      time: 2000
  }
);
$('.carousel-inner').slick({
  dots: false,
  infinite: true,
  speed: 50,
  autoplaySpeed: 1000,
  fade: true,
  cssEase: 'linear',
  autoplay:true,
  arrows:false
}); 

$(window).scroll(function(){
if($(window).scrollTop()> 100){
  $('.menu').addClass('nav-scroll')
}
else{
  $('.menu').removeClass('nav-scroll')
}
})
 
  AOS.init(); 

  const text = documment.querySelector('.text p');
  text.innerHTML = text.innerText.split("").map(
    (char,i) =>
    `<span style="transform:rotate(${i * 8.2}deg)">${char}></span>`
  ).join("") 

 