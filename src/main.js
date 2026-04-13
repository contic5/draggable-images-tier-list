import './mystyle.css'
import './style.css'

let image_srcs=["apple.png","bananas.png","blueberries.png","broccoli.png","brown-rice.png","carrot.png","celery.png","chocolate-cake.png","cheeseburger.png","cookies.png","diet-coke.png","donuts.png","eggs.png","french-fries.png","funnel-cake.png","ice-cream.png","milk-bread.png","pizza.png","popeye-spinach.png","potato-chips.png","salad.png"];
image_srcs.sort();

let tier_background_colors=["#b23fd1","#15c0f5","#4eda3e","#fcff06","#fb9330","#fe0102","#5a0707"];

export function allowDrop(ev) 
{
  ev.preventDefault();
}

export function drag(ev) {
  console.log("Drag");
  ev.dataTransfer.setData("Image", ev.target.id);
}

export function drop(ev) {
  console.log("Drop");
  let data = ev.dataTransfer.getData("Image");
  ev.target.appendChild(document.getElementById(data));
  ev.preventDefault();
}


function load_images()
{
  //<img id="drag1" src="public/popeye-spinach.png" draggable="true">
  //document.getElementById("drag1").ondragstart=()=>{drag(event)};
  for(let image_src of image_srcs)
  {
    let image=document.createElement("img");
    image.id=image_src;
    image.src=image_src;
    image.draggable="true";
    image.ondragstart=()=>{drag(event)};
    image_div.appendChild(image);
  }
}
function load_divs()
{
  let tier_list_divs=document.getElementsByClassName("tier");
  for(let i=0;i<tier_list_divs.length;i++)
  {
    let tier_list_div=tier_list_divs[i];
    tier_list_div.ondrop=()=>{drop(event)};
    tier_list_div.ondragover=()=>{allowDrop(event)};
    tier_list_div.style.backgroundColor=tier_background_colors[i];
  }
}
let image_div=document.getElementById("image_div");
load_images();
load_divs();