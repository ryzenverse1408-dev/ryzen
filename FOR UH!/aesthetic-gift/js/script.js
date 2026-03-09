/* cursor glow */

const cursor = document.querySelector(".cursor")

document.addEventListener("mousemove",(e)=>{

cursor.style.left = e.clientX + "px"
cursor.style.top = e.clientY + "px"

})

/* page transition */

document.querySelectorAll("a").forEach(link=>{

link.addEventListener("click",function(e){

const target = this.getAttribute("href")

if(target.includes(".html")){

e.preventDefault()

document.body.style.opacity = 0

setTimeout(()=>{

window.location = target

},300)

}

})

})

/* typing letter */

const text = `

umm i hope you would like this, i know its not in comparison to a real gift but still.
At that day, i was also bit nervous, not for what others would think but for how things would turn out, but i am glad everything was fine.
As i thought it would be a best virtual gift for a reader.

`

let i = 0

function typing(){

const el = document.getElementById("typingText")

if(!el) return

if(i < text.length){

el.innerHTML += text.charAt(i)

i++

setTimeout(typing,35)

}

}

typing()

/* music start after click */

const music = document.getElementById("bgMusic")

document.addEventListener("click",()=>{

if(music){
music.play().catch(()=>{})
}

},{once:true})

/* music start */

function startMusic(){
    if(music){
        music.volume = 0.5
        music.play().catch(()=>{})
    }
}

document.addEventListener("click", startMusic, {once:true})
