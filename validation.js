function validateForm() {
 event.preventDefault(); 
  let x = document.forms["myForm"]["fname"].value;

  if (x === "") {
    alert("Name must be filled out");
    return;
  }

  console.log(x);
}