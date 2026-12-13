let cursor = document.querySelector(`.cursor`)
let cursorSm = document.querySelector(`.cursorSm`)

function mouseMove(event){
    let top = event.pageY
    let left = event.pageX
    cursor.style.top = top +`px`
    cursor.style.left = left +`px`
    cursorSm.style.top = top +`px`
    cursorSm.style.left = left +`px`  
}
window.addEventListener(`mousemove`,mouseMove)
            
    //////////////POPUP AREA//////////
let popup = document.querySelector(`.popup`)
let closePop = document.querySelector(`.Popbutton`)

function hidePop(){
    popup.style.display = `none`
}
closePop.addEventListener(`click`,hidePop)

 ///////// SIDEBAR AREA /////////
let button = document.querySelector('nav button')
let sidebar = document.querySelector('.sidebar')

function openSidebar(){
    sidebar.classList.add('open');
}

button.addEventListener("click", openSidebar);


let closeBtn = document.querySelector('.sidebar .sidebarheader button')

function closeSidebar(event){
    if (event.key  == "Escape") {
    }
    sidebar.classList.remove('open')
}

closeBtn.addEventListener("click", closeSidebar);

window.addEventListener("keyup", closeSidebar);