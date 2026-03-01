document.addEventListener("DOMContentLoaded", function(){

    colorbox=document.getElementById("color-box")
    changecolor=document.getElementById("change-color-btn")

    function getRandomColor() {
        letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
          color += letters[Math.floor(Math.random() * 16)];
        }
       return color;
    }

    changecolor.addEventListener("click", function() {
    colorbox.style.backgroundColor = getRandomColor();
  });    
    
})

