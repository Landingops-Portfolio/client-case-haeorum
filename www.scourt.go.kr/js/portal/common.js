/* *****************************************
	layerPopup
	fix : 20121105 - height error
***************************************** */

function layerPopup(e){
	var element = $(document.getElementById(e));
	var height = $('body').height();
	var heightPo = $(window).scrollTop()+($(window).height()/2)-10;
	
	$('body').append('<div id="fade"> </div>');
	$('#fade').css({
		height:height
	});
	$('#fade').fadeIn();
	
	element.css({
		top:heightPo
	}).fadeIn();
};



/* 
* 모바일/ PC 구분
*/
function detectmob() {
 if( navigator.userAgent.match(/Android/i) 
		   || navigator.userAgent.match(/webOS/i) 
		   || navigator.userAgent.match(/iPhone/i) 
		   || navigator.userAgent.match(/iPad/i) 
		   || navigator.userAgent.match(/iPod/i) 
		   || navigator.userAgent.match(/BlackBerry/i) 
		   || navigator.userAgent.match(/Windows Phone/i) )
  {
       return "Y"; 
  } 
 else { 
       return "N"; 
  } 
}

/*
* 메뉴카운트
*/
function fn_reg_menu_log(mobileYn, menuNm){
	var url  = document.location.href;
	
	if(url.indexOf("View")>-1) return;
//	
	var obj = {
		"mobileYn": mobileYn
		,"menuNm": menuNm
	};
	$.ajax({
      url: "/Log/registMenuInfo.work",
      dataType:'json',
      async : false,
      type: 'post',
      data: obj,
      contentType: "application/x-www-form-urlencoded; charset=utf-8",
      success:function(obj) {
      	
      },
      error:function(xhr, status, error) { 
      	//alert("xhr="+xhr+"status="+status+"error="+error);
      	//alert("작업 수행중 오류가 발생하였습니다.");
    		return;
      }
	});
}

/*
 * 법원사람들 페이지 팝업
 * */
function fn_peoplesOpenPopup(){
	var newsletter = window.open('/portal/gongbo/PeoplePopupList.work?gubun=7', 'newsletter', 'top=100, left=100, width=800, height=600, toolbar=no, fullscreen=no, directories=no, status=no, scrollbars=yes, menubar=no, location=no, resizable=no');
	newsletter.focus();
}
