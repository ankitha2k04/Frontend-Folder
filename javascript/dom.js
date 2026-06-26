//document.querySelector("h1").innerText ="DOM METHODS IN JAVASCRIPT" innertext-->visible text
document.querySelector("h1").innerHTML = "<h2><i>DOM METHODS IN JAVASCRIPT</i><h2>"//innetHtml --> html tag itself
//document.querySelector("button").textContent = "Click"//textcontent --> visible and invisible text 


let p = document.querySelectorAll("h4");
p.forEach((p) => {p.style.color = "Green"; p.style.backgroundColor="blue"})
document.getElementById("ids").style.fontSize = "40px"

let text = document.getElementsByClassName("ytext")
 for(let i=0; i <= text.length; i++) {
        text[i].style.color="yellow"
        text[i].style.backgroundColor="black"
    }


function submit() {
  let v = document.getElementsByName("name")[0].value;
  document.getElementById("value").innerText = v;
}
  function change() {
    let paras = document.getElementsByTagName("p")
    for(let i=0; i <= paras.length; i++) {
        paras[i].style.color="pink"
        paras[i].style.backgroundColor="black"
    }
}