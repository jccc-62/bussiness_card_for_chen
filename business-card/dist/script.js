$(document).ready(function () {
  const $card = $('#card');

  $card.on('click', function () {
    const isFlipped = $(this).hasClass('flipped');

    if (!isFlipped) {
      
      $(this).addClass('flipped');
      
      setTimeout(() => {
        $(this).addClass('is-back');
      }, 300);
    } else {
      
      $(this).removeClass('flipped');
      setTimeout(() => {
        $(this).removeClass('is-back');
      }, 300);
    }
  });
});
