$(document).ready(function(){

	//2019.08.29 손화영 [19A-SCW-0057] [홈페이지] HTTPS 접속 적용 및 지방법원 웹접근성 인증마크 제거
	if(document.location.protocol == "http:"){
		document.location.href = document.location.href.replace("http:","https:");
	}

	// Search Button ***************************************************************/
	
	$(".util .searchicon").click(function(){
		
		if ( $(".header .search").hasClass("vis") ){
			$(".header .search").removeClass("vis");
		} else {
			$(".header .search").addClass("vis");
		}
	});
	


	
	// intro 이미지 롤링 **********************************************************/
	

	
	var curIndex = 0;
	var preIndex = -1;
	var imageCount = 5;
	
	
	$(".gateimg li").css({
		'opacity':0
	});
		
	
	showImage(curIndex);
	
	start();
	
	function start(){
		
		// 2017.12.14 정지버튼 관련 추가 수정
		//setInterval( function(){
		timerId = setInterval( function(){
			curIndex = preIndex+1;
			showImage(curIndex);
		}, 5000);
	}
	


	$(".anc .ancL").click(function(){
		
		curIndex = preIndex-1;
		
		showImage(curIndex);
	});
	
	$(".anc .ancR").click(function(){
		
		curIndex = preIndex+1;
		
		
		showImage(curIndex);
		
	});
	
	// 2017.12.14 정지버튼 관련 추가 start
	function stop(){
		clearInterval(timerId);
	}
	
	$(".control2 .pause").click(function(){
		if ( $(this).hasClass("stop")){
			$(".control2 span").text("정지");
			start();
			$(this).removeClass("stop");
		} else {
			$(".control2 span").text("재생");
			stop();
			$(this).addClass("stop");
		}				
	});	
	
	$(".control2 .ancL").click(function(){		
		curIndex = preIndex-1;		
		showImage(curIndex);
	});
	
	$(".control2 .ancR").click(function(){		
		curIndex = preIndex+1;		
		showImage(curIndex);		
	});
	// 정지버튼 관련 추가 end

	function showImage(index) {
		
		if ( index >= imageCount ) {
			index = 0;
		} else if (index < 0) {
			index = imageCount - 1;
		}
		
		$(".gateimg li").eq(preIndex).animate({
			opacity: 0,
		}, 1000, function(){
			
		});
		
		$(".gateimg li").eq(index).animate({
			opacity: 1,
		}, 1000, function(){
			preIndex = index;
		});
		
//		alert("preIndex" + preIndex);
//		alert("curIndex" + curIndex);
		
	}
	
	
// layer popup
	
	$(".layerBtn").click(function(){
		
		
		$(".layer").css("top", Math.max(0, (($(window).height() - $(".layer").outerHeight()) / 2 ) + $(window).scrollTop()) + "px");
		//$(".layer").css("top", 10 + "px");
		//$(".contentIn .layer").css("left", Math.max(0, (($(window).width() - $(".contentIn .layer").outerWidth()) / 2 ) + $(window).scrollLeft()) + "px");
		
		/*
		var tx = ($(window).width() - $(".layer").width()) / 2;
		var ty = ($(window).height() - $(".layer").height()) / 2;
		*/
		
		//$(".contentIn .layer").css( {left:tx + "px", top:ty + "px"} );
		
		
		$("#layer1").removeClass("unVis").addClass("vis");
		$(".back").addClass("layerPopBg");
	});
	
	$(".layer .layerClose").click(function(){
		$(".layer").removeClass("vis").addClass("unVis");
		$(".back").removeClass("layerPopBg");
	});

// Tab ???
	$(".tab .tabTitle > li").click(function(){
		
		$(".tab .tabTitle > li").removeClass("active");
		$(this).addClass("active");
		
		$(".tab .tabTitle li").children("a").attr('title',''); //2022.11.18 added
		$(this).children("a").attr('title','선택됨'); //2022.11.18 added

		$(".tab .tabContent").removeClass("active");
		var activeTab = $(this).attr('class').split(" ")[0];
		$("#" + activeTab).addClass("active");
	});
	
	
// subTab ???
	$(".subTab .subTabTitle > li").click(function(){
		
		$(".subTab .subTabTitle > li").removeClass("active");
		$(this).addClass("active");
		
		$(".subTab .tabTitle li").children("a").attr('title',''); //2022.11.18 added
		$(this).children("a").attr('title','선택됨'); //2022.11.18 added

		$(".subTab .subTabContent").removeClass("active");
		var activeTab = $(this).attr('class').split(" ")[0];
		$("#" + activeTab).addClass("active");
	});

});

function search_top(search_kind, paging) {
	var form = document.searchForm_top;
	
	form.searchWord.value = form.dpWord.value;
	if(form.dpWord.value == "") return;
	form.search_kind.value = search_kind;
	if(search_kind==0) form.section.value= "";
	//else if(search_kind==1) form.section.value= "home_category";
	//else if(search_kind==2) form.section.value= "home_web";
	//else if(search_kind==3) form.section.value= "home_board";
	//else if(search_kind==4) form.section.value= "home_doc";
	//else if(search_kind==5) form.section.value= "home_minwon";
	//else if(search_kind==6) form.section.value= "home_attach";
	
	if(paging==0) form.pg.value = 1;
//	form.searchWord.value=encodeURIComponent(form.searchWord.value);	
	form.submit();
}

function fn_keywordSearch_top(){
    if(event.keyCode==13){	    	
    	search_top(0, 0);
    }
}
