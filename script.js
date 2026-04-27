function upDate(previewpic){
    console.log("Evenement déclenché");
    let image = document.getElementById("image");
    image.style.backgroundImage="url('" + previewpic.src +"')";
    image.innerHTML = previewpic.alt;
}

function unDo(){
    let image = document.getElementById("image");
    image.style.backgroundImage ="none";
    image.innerHTML = "Passez la souris ou utilisez le clavier sur une image.";
      } 

function ajouterTabFocus() {
  console.log("La page est chargée");

  let images = document.querySelectorAll(".galerie img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}