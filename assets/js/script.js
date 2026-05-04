let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

toggle_sidebar.addEventListener("click" , ( ) =>{
    let sidebarright= window.getComputedStyle(sidebar).right;
    if (window.innerWidth > 767){
        if (sidebarright === "0px"){
            sidebar.style.right = "-250px";
            content.style.marginRight = "0";
        }
        else{
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }
    }
    else{
        if(sidebarright === "0px"){
            sidebar.style.right = "-250px";
        }
        else{
           sidebar.style.right = "0"; 
        }
    }
});

// toggle_sidebar.addEventListener("click",( ) =>{
//     let sidebarwidth = window.getComputedStyle(sidebar).width;
//     if(sidebarwidth =="250px"){
//         sidebar.style.width = "0";
//         content.style.marginRight = "0";
//     }
//     else {
//         sidebar.style.width = "250px";
//         content.style.marginRight = "250px";
//     }
// })



let messagecontainer = document.getElementById('message-container');
let messagearea = document.getElementById('message-area');
messagecontainer.addEventListener("click",function(){
    messagearea.style.display=messagearea.style.display === "block" ? "none" : "block";
});

let profilecontainer = document.getElementById('profile-container');
let profilearea = document.getElementById('profile-area');
profilecontainer.addEventListener("click" , function(){
   profilearea.style.display = profilearea.style.display === "block" ? "none" : "block";
});



