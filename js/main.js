$(document).ready(function () {
  $("#hero_section").owlCarousel({
    loop: true,
    nav: true,
    items: 1,
    autoplay: true,
    dots: false,
    margin: 0,
    smartSpeed: 1000,
    responsive: {
      0: {
        nav: false,
      },
      768: {
        nav: true,
      },
      1000: {},
    },
  });

  // project slider
  $(".project_slider").owlCarousel({
    loop: true,
    nav: false,
    dots: true,
    autoplay: true,
    smartSpeed: 1000,
    margin: 20,

    responsive: {
      0: {
        nav: false,
        items: 1,
      },
      768: {
        items: 2,
      },
      1140: {
        items: 2,
        center: true,
      },
    },
  });
  // reviews
  $("#review_slider").owlCarousel({
    loop: true,
    nav: false,
    dots: true,
    autoplay: true,
    smartSpeed: 1000,
    responsive: {
      0: {
        items: 1,
      },
    },
  });
});
