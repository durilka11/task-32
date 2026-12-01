$(document).ready(function(){
    $('#subscribePopupButton').click(function(){
		$('.overlay').css({'visibility': 'visible', 'opacity': 1});
		$('.popup_wrapper').css({'visibility': 'visible', 'opacity': 1});
	});
    
    $('#closeButton').click(function(){
		$('.overlay').css({'visibility': 'hidden', 'opacity': 0});
		$('.popup_wrapper').css({'visibility': 'hidden', 'opacity': 0});
	});
    
//       $('.overlay').click(function(e) {
//        if ($(e.target).closest('.popup_wrapper').length == 0) {
//            $(this).fadeOut();                 
//        }
//    });
    $('#popupWindow').click(function(event){
		$('.overlay').css({'visibility': 'hidden', 'opacity': 0});
		$('.popup_wrapper').css({'visibility': 'hidden', 'opacity': 0});
	});
    
});


       
//function popa()
//{
//    if
//}