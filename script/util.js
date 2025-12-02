function formatNumber(str) {
	const num = str.replace(/[^0-9]/g, '');
	return num;
}

function formatPhone(phone) {
  const phone_trim = formatNumber(phone);

  const mobile_prefix = ["010", "011", "016", "017", "018", "019"];

  
  if(phone_trim.length >= 10) {
    if(mobile_prefix.includes(phone_trim.substr(0,3))) {
      if(phone_trim.length >= 11) {
        return phone_trim.substr(0,3) + "-" + phone_trim.substr(3,4) + "-" + phone_trim.substr(7);
      } else {
        return phone_trim.substr(0,3) + "-" + phone_trim.substr(3,3) + "-" + phone_trim.substr(6);
      }
    } else {
      if(phone_trim.substr(0,2) == "02") {
        return phone_trim.substr(0,2) + "-" + phone_trim.substr(2,4) + "-" + phone_trim.substr(6);
      } else {
        if(phone_trim.length >= 11) {
          return phone_trim.substr(0,3) + "-" + phone_trim.substr(3,4) + "-" + phone_trim.substr(7);
        } else {
          return phone_trim.substr(0,3) + "-" + phone_trim.substr(3,3) + "-" + phone_trim.substr(6);

        }
      }
    }

  } else {
    return phone_trim;
  }
} 
function checkValidEmail(email) {
	const regexp = /[_\-\.0-9A-z]+@([_\-\.0-9A-z]+\.)+[A-z]{2,}/; 

	if(email.match(regexp) != null) return true;
	else return false;
}
function numOnly(obj,frm,isCash){
	//입력필드의 입력값이 숫자 입력가능.
	//사용예 : <input type="text" name="text" onKeyUp="javascript:numOnly(this,document.폼이름,true);">
	//세자리 콤마 사용시 true , 숫자만 입력 시 false
	if (event.keyCode == 9 || event.keyCode == 37 || event.keyCode == 39) return;
	var returnValue = "";
	for (var i = 0; i < obj.value.length; i++){
		if (obj.value.charAt(i) >= "0" && obj.value.charAt(i) <= "9"){
			returnValue += obj.value.charAt(i);
		}else{
			returnValue += "";
		}
	}
	if (isCash){
		obj.value = cashReturn(returnValue);
		return;
	}
	obj.focus();
	obj.value = returnValue;
}

function onlyNumber(e)
{
	var code = (window.event)?event.keyCode:e.which;
	if ((code != 13 && code != 8) && (code < 48) || (57 < code)){
		if (navigator.appName!="Netscape"){
			event.returnValue=false;
		}
		else{
			e.preventDefault();
		}
	}
}


function numOnlyTime(obj,frm){
	if (event.keyCode == 9 || event.keyCode == 37 || event.keyCode == 39) return;
	var returnValue = "";
	for (var i = 0; i < obj.value.length; i++){
		if (obj.value.charAt(i) >= "0" && obj.value.charAt(i) <= "9"){
			returnValue += obj.value.charAt(i);
		}else{
			returnValue += "";
		}
	}
	if(parseInt(returnValue,10) >= 24) returnValue = "";
	obj.focus();
	obj.value = returnValue;
}


function numOnlyDay(obj,frm){
	if (event.keyCode == 9 || event.keyCode == 37 || event.keyCode == 39) return;
	var returnValue = "";
	for (var i = 0; i < obj.value.length; i++){
		if (obj.value.charAt(i) >= "0" && obj.value.charAt(i) <= "9"){
			returnValue += obj.value.charAt(i);
		}else{
			returnValue += "";
		}
	}
	if(parseInt(returnValue,10)==0 || parseInt(returnValue,10)>=32 || !returnValue) returnValue = "01";
	obj.focus();
	obj.value = returnValue;
}


function isNumber(str) {
	if (str) {
		if (str.search(/[^0-9]/g) == -1) return true;
		else return false;
	}
	else return false;
}


function korOnly(str) {
	var strLength = str.length;
	var i;
	var Unicode;
	for (var i=0; i<strLength; i++){
		Unicode = str.charCodeAt(i);
		if ( !(44032 <= Unicode && Unicode <= 55203) ) return false;
	}
	return true;
}



function cashReturn(numValue){
	//numOnly함수에 마지막 파라미터를 true로 주고 numOnly를 부른다.
	var cashReturn = "";
	numValue = numValue + "";
	for (var i = numValue.length-1; i >= 0; i--){
		cashReturn = numValue.charAt(i) + cashReturn;
		if (i != 0 && i%3 == numValue.length%3) cashReturn = "," + cashReturn;
	}
	return cashReturn;
}











function isValidEmail(str){
	var pattern = /^[-_a-zA-Z0-9]+@[\.a-zA-Z0-9-]+\.[a-zA-Z]+$/;
	return (pattern.test(str)) ? true : false;
}








// ID, PW 체크
function is_IDPW_Old(id_pw){
	if(id_pw.length < 4 || id_pw.length > 10){
		return false;
	}
	for(var i = 0; i < id_pw.length; i++) {
		var chr = id_pw.substr(i,1);
		if((chr < '0' || chr > '9') && (chr < 'a' || chr > 'z')) {
			return false;
		}
	}
	return true;
}

function is_IDPW_New(id_pw){
	if(id_pw.length < 4 || id_pw.length > 10){
		return false;
	}
	var j = k = 0;
	for(var i=0; i<id_pw.length; i++){
		var chr = id_pw.substr(i,1);
		if((chr < '0' || chr > '9') && (chr < 'a' || chr > 'z')){
			return false;
		}
		if(chr >= '0' && chr <= '9')
			j++;
		if(chr >= 'a' && chr <= 'z')
			k++;
	}
	return true;
}







// 각종 전화번호(휴대폰),팩스번호
function IsPhoneNo(fname01,len01,fname02,len02,fname03,len03,mess) {
	var num01 = fname01.value;
	var num02 = fname02.value;
	var num03 = fname03.value;
	if (len01 == 9){
		if (num01!='010' && num01!='011' && num01!='016' && num01!='017' && num01!='018' && num01!='019'){
			alert(mess + "의 첫번째란은 010,011,016,017,018,019 중의 하나여야 합니다!");
			fname01.focus();
			fname01.select();
			return false;
		}
	} else {
		if (!isNumber(num01) || num01.length<len01){
			alert(mess + "의 첫번째란은 '" + len01 + "'자리 이상의 정수여야 합니다!");
			fname01.focus();
			fname01.select();
			return false;
		}
	}
	if (!isNumber(num02) || num02.length<len02){
		alert(mess + "의 두번째란은 '" + len02 + "'자리 이상의 정수여야 합니다!");
		fname02.focus();
		fname02.select();
		return false;
	}
	if (!isNumber(num03) || num03.length<len03){
		alert(mess + "의 세번째란은 '" + len03 + "'자리 이상의 정수여야 합니다!");
		fname03.focus();
		fname03.select();
		return false;
	}
	return true;
}


function j_ajax_gethttprequest(fm, type, url, urladd, functionname)
{
	var xmlhttp=null;

	var responsetext="";

	if(window.XMLHttpRequest)
	{
		xmlhttp=new XMLHttpRequest();
	}
	else
	{
		xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
	}

	switch(type)
	{
		case "post" :
			xmlhttp.open("POST", url, true);
			break;

		case "get" :
			xmlhttp.open("GET", url, false);
			break;
	}

	xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
	xmlhttp.send(urladd);

	xmlhttp.onreadystatechange=function()
	{
		if(xmlhttp.readyState==4 && xmlhttp.status==200 && xmlhttp.statusText=="OK")
		{
			str=xmlhttp.responseText;
			eval(functionname);
		}
	}
}

function checkBatchimEnding(word) {
  if (typeof word !== 'string') return null;
 
  var lastLetter = word[word.length - 1];
  var uni = lastLetter.charCodeAt(0);
 
  if (uni < 44032 || uni > 55203) return null;
 
  return (uni - 44032) % 28 != 0;
}