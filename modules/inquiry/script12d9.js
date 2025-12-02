async function submitForm() {
  const form = document.querySelector("#write-form");

  if(form.querySelector("#submitFlag").value != "0") {
    alert("처리중입니다. 잠시 기다려주세요.");
    return;
  }

  let emptyColumn = Array.from(form.querySelectorAll(".required")).find(el=>{
    if(el.type == "radio" || el.type == "checkbox") {
      return (form.querySelectorAll("[name='"+el.name+"']:checked").length < 1);
    } else {
      return (el.value.trim() == "");
    }
  });

 
  if(emptyColumn) {
    const label = emptyColumn.closest(".input-wrap").querySelector(".input-title").innerText.trim();
    let alertMessage = label + (checkBatchimEnding(label) === true ? "을":"를")+" ";

    if(emptyColumn.type == "radio" || emptyColumn.type == "checkbox" || emptyColumn.type == "select-one") {
      alertMessage += "선택해주세요.";
    } else {
      alertMessage += "입력해주세요.";
    }

    alert(alertMessage);
    emptyColumn.focus();
    return;
  }

  if(document.querySelector("#inq_privacy") && !document.querySelector("#inq_privacy").checked) {
    alert("개인정보 이용에 동의해주세요.");
    return;
  }

  form.querySelector("#submitFlag").value = "1";

  const formData = new FormData(form);

  let response = await fetch("/modules/inquiry/act.php", {
    method: "POST",
    body: formData
  });

  let result = await response.json(); 
  
  if(result.RESULT == "SUCCESS") {
    alert("상담이 접수되었습니다.");
    location.reload();
  } else {
    alert(result.MESSAGE ? result.MESSAGE:"에러가 발생하였습니다.");
    form.querySelector("#submitFlag").value = "0";
  }
}