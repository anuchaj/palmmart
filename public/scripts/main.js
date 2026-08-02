const menuButton = document.querySelector("#menu-toggle");

const navigation = document.querySelector("#navigation");


if(menuButton){

    menuButton.addEventListener("click",()=>{

        navigation.classList.toggle("show");

    });

}