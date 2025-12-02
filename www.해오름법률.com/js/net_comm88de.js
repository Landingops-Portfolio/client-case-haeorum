	$(window).load(function () {
		if ($(this).scrollTop() > 50) {
			$(".top_wrap").addClass("flv");
		} else {
			$(".top_wrap").removeClass("flv");
		}
	});
	
	$(window).scroll(function() {

			if ($(this).scrollTop() > 50) {
				$(".top_wrap").addClass("flv");
			} else {
				$(".top_wrap").removeClass("flv");
			}
	});

	$(document).ready(function(){
			$(".top_wrap .nav_dep1_a").on("mouseenter", function(){
				$(this).next(".nav_dep2_ul").show();
			});

			$(".top_wrap .nav_dep1_li").on("mouseleave", function(){
				$(this).find(".nav_dep2_ul").hide();
			});

			$(".top_wrap .nav_dep2_ul").on("mouseenter", function(){
				$(this).prev(".nav_dep1_a").addClass("nav_dep1_hover");
				$(".nav_dep2_ul").not($(this)).prev(".nav_dep1_a").removeClass("nav_dep1_hover");
			});




		//  모바일 메뉴
			$(".t_mm_btn").on("click", function(){

				$(".total_menu_pop").fadeIn();
				$(".total_menu_wrap").animate({
					right: '0',
				  });
			});
			$(".total_menu_close, .total_menu_bg").on("click", function(){
				$(".total_menu_pop").fadeOut();
				$(".total_menu_wrap").animate({
					right: '-100%',
				  });
			});

		//검색
			$(".t_m_etc_wrap").on("click", function(){
				$(".mob_search_wrap").slideDown();
			});
			$(".mob_search_close").on("click", function(){
				$(".mob_search_wrap").slideUp();
			});


		//찜

			$(".item_over_attend").on("click", function(){
				$(this).toggleClass('item_over_attend_act');
			});

		// 카트담기
			$(".item_over_cart").on("click", function(){
				$(this).parents(".item_wrap").find(".item_cart_wrap").fadeIn();
				$(".item_wrap .item_over_cart").not($(this)).parents(".item_wrap").find(".item_cart_wrap").fadeOut();
			});
			$(".item_cart2").on("click", function(){
				$(".item_cart_wrap").fadeOut();
			});


		//서브 탭
			$('.sub_tab_wrap a').click(function(){							//선택자를 통해 tabs 메뉴를 클릭 이벤트를 지정해줍니다.
				var tab_id = $(this).attr('data-tab');

				$('.sub_tab_wrap a').removeClass('sub_tab_act');			//선택 되있던 탭의 current css를 제거하고
				$('.sub_article_tab').removeClass('sub_tab_act');

				$(this).addClass('sub_tab_act');								////선택된 탭에 current class를 삽입해줍니다.
				$("#" + tab_id).addClass('sub_tab_act');
			});

			$('.esgtab_tab_wrap a').click(function(){							//선택자를 통해 tabs 메뉴를 클릭 이벤트를 지정해줍니다.
				var tab_id = $(this).attr('data-tab');

				$('.esgtab_tab_wrap a').removeClass('esgtab_act');			//선택 되있던 탭의 current css를 제거하고 
				$('.esgtab_wrap').removeClass('esgtab_act');		

				$(this).addClass('esgtab_act');								////선택된 탭에 current class를 삽입해줍니다.
				$("#" + tab_id).addClass('esgtab_act');
			});


	var f_related = $('.f_related_slide');
			f_related.owlCarousel({
				loop:true,
				nav:false,
				dots:false,
				autoplay:true,
				autoplayTimeout:3000,
				autoplayHoverPause:true,
				responsive:{
					0:{
						items:2,
						margin:10,
					},
					600:{
						items:3,
						margin:10,
					},
					1024:{
						items:4,
						margin:20,
					},
					1300:{
						items:5,
						margin:20,

					},
					1600:{
						items:6,
						margin:10,

					}
				}
			});
		// 즐겨찾기 추가
		 $('#favorite').on('click', function(e) {
			var bookmarkURL = window.location.href; 
			var bookmarkTitle = document.title; 
			var triggerDefault = false; 

			if (window.sidebar && window.sidebar.addPanel) { 
					// Firefox version < 23 
				window.sidebar.addPanel(bookmarkTitle, bookmarkURL, ''); 
				} else if ((window.sidebar && (navigator.userAgent.toLowerCase().indexOf('firefox') > -1)) || (window.opera && window.print)) { 
					// Firefox version >= 23 and Opera Hotlist 
					var $this = $(this); 
						$this.attr('href', bookmarkURL); 
						$this.attr('title', bookmarkTitle); 
						$this.attr('rel', 'sidebar'); 
						$this.off(e); 
					triggerDefault = true; 
				} else if (window.external && ('AddFavorite' in window.external)) { 
				// IE Favorite 
				window.external.AddFavorite(bookmarkURL, bookmarkTitle); 
				} else { 
				// WebKit - Safari/Chrome 
				alert((navigator.userAgent.toLowerCase().indexOf('mac') != -1 ? 'Cmd' : 'Ctrl') + '+D 키를 눌러 즐겨찾기에 등록하실 수 있습니다.'); 
				} return triggerDefault; 
			});



	});

//서브페이지 제목
$(document).ready(function(){
	var menutit = ".total_menu_wrap .row_01 a#"+ $('body').attr('id');
	var smenutit = ".total_menu_wrap  .row_02 a."+ $('body').attr('class');
	var ssmenutit = "#thirdpane[name="+ $('body').attr('class') + "] ul li a." + $('body').attr('name');
	var eng_sub_tit = "#sub_top_wrap .h2_msg span"

	var menutxt = $(menutit).text(); // 1차메뉴
	var smenutxt = $(smenutit).text(); //2차메뉴
	var ssmenutxt = $(ssmenutit).text(); // 3차메뉴

	if(smenutxt != ''){ 
		$("#secondpane ul li a."+ $('body').attr('class')).addClass("act"); // 서브 중간 3차메뉴 중 해당 페이지에 맞는 3차메뉴만 보이게
	}


	$(".sub_layout_tit h3.sub_tit span").text(smenutxt); // 서브페이지 h2 제목
	$("#sub_menu ul li #firstpane_menu_head").text(menutxt);


	$(".sub_top_wrap h2.sub_top_tit").text(menutxt); // 서브페이지 h2 제목
	$("body#buy .sub_top_wrap h2.sub_top_tit").text('구매하기'); // 서브페이지 h2 제목

	$("#sub_menu ul li #firstpane_menu_head").text(menutxt);
	$("#sub_menu ul li #secondpane_menu_head").text(smenutxt);
	$("#sub_menu ul li #thirdpane_menu_head").text(ssmenutxt);


	$("#sub_con h3.sub_tit .sub_ttext").text(smenutxt); // 서브페이지 h3 제목
	$("#sub_menu ul li #secondpane_menu_head").text(smenutxt);


	if(ssmenutxt != ''){
		$(".sub_map_view").html("<div class='sub_map_item sub_map0'>H</div><div class='sub_map_item sub_map1'>" + menutxt + "</div><div class='sub_map_item sub_map2'>" + smenutxt + "</div><div class='sub_map_item sub_map3'>" + ssmenutxt + "</div>"); 
		$(".sub_header_wrap h3.sub_tit").text(ssmenutxt); // 서브페이지 h3 제목
	} else if (smenutxt != '') { 
		$(".sub_map_view").html("<div class='sub_map_item sub_map0'>H</div><div class='sub_map_item sub_map1'>" + menutxt + "</div><div class='sub_map_item sub_map2'>" + smenutxt + "</div>"); 
		$(".sub_header_wrap h3.sub_tit").text(smenutxt); // 서브페이지 h3 제목
	} else { 
		$(".sub_map_view").html("<div class='sub_map_item sub_map0'>H</div><div class='sub_map_item sub_map1'>" + menutxt + "</div>"); 
		$(".sub_header_wrap h3.sub_tit").text(menutxt); // 서브페이지 h3 제목
	}

	if(ssmenutxt != ''){
		// 3차 메뉴가 있을 때

		$("#thirdpane[name="+ $('body').attr('class') + "]").addClass('on'); // 서브 중간 3차메뉴 중 해당 페이지에 맞는 3차메뉴만 보이게

		$("#sub_con_wrap h3.sub_tit .sub_ttext").text(ssmenutxt); // 서브페이지 h3 제목
		$("#sub_menu ul li #thirdpane_menu_head").text(ssmenutxt);
		$("#sub_menu ul li #thirdpane_menu_head").addClass('submenu_point');
	}
	else {
		// 3차 메뉴가 없을 때
		$("#sub_con_wrap h3.sub_tit .sub_ttext").text(smenutxt); // 서브페이지 h3 제목
		$("#sub_menu ul li #secondpane_menu_head").addClass('submenu_point');
	}


});



//서브메뉴 드롭다운
$(document).ready(function(){
	function slideDown(target) {
		slideUp();
		$(target).addClass('on').slideDown();
		$('.dd_head').addClass('on');

	}
	function slideUp() {
		$('.dd_body').removeClass('on').slideUp();
		$('.dd_head').removeClass('on');
	}
	$('.dd_head').on('click', function() {
		var dropdown = $(this).siblings('.dd_body');
		dropdown.hasClass('on') ? slideUp() : slideDown(dropdown);
		return false;
	});
});

function submitSearchForm() {
	const form = document.querySelector("#search-success-form");
	if(!form) return false;

	const keyword = form.querySelector("[name='keyword']");
	if(keyword.value.trim() == "") {
		alert("검색어를 입력해주세요.");
		return false;
	}

	form.action = "/instance_01.html";
	return true;	
}

function searchShortCut(a) {
	const keyword = a.dataset.keyword;
	if(!keyword) return;

	const form = document.querySelector("#search-success-form");
	if(!form) return ;

	form.querySelector("[name='keyword']").value = keyword;

	if(submitSearchForm()) form.submit();
}
