document.addEventListener("DOMContentLoaded", function() {
    // Your menu-related JavaScript code here
    // ...


// variable creation from id
var menuBtn = document.getElementById("menuBtn")

        var sideNav = document.getElementById("sideNav")

        var menu = document.getElementById("menu")
        var menuTitle = document.getElementById("menutitle")
        
        // sets the navigation to right, off screen
        sideNav.style.right = "-414px";

        menuBtn.onclick = function() {
        // condition for when the menu is -250px right and if so brings it back and make changes for the icon
       
            if (sideNav.style.right == "-414px") {
                sideNav.style.right = "0";
                menu.src = "img/close.svg";
                menuTitle.textContent = "Back";
       
               
       
              
              

            } else {
        // state for when menu is inactive, therefore its -250px off screen
                sideNav.style.right = "-414px";
               
                menu.src = "img/menu.svg";
                menuTitle.textContent = "Menu";
                menuTitle.style.color = "initial";
            
            
       
            

            }
        }
    });
        // jqeury interactions
        // the code will fun when the document is ready (done loading)
       // This code will attach the click event to anchor tags when a button with the ID 'triggerButton' is clicked
$("#triggerButton").on('click', function() {
    $("a").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function() {
                window.location.hash = hash;
            });
        }
    });
});



