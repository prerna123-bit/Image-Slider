const slides = [

{
img:"https://picsum.photos/id/10/1200/600",
title:"Beautiful Mountains",
desc:"Enjoy the beauty of nature"
},

{
img:"https://picsum.photos/id/20/1200/600",
title:"Blue Ocean",
desc:"Feel the freshness of sea"
},

{
img:"https://picsum.photos/id/30/1200/600",
title:"Waterfall",
desc:"Relax with natural waterfalls"
},

{
img:"https://picsum.photos/id/40/1200/600",
title:"Sunset Beach",
desc:"Beautiful sunset view"
},

{
img:"https://picsum.photos/id/50/1200/600",
title:"Green Forest",
desc:"Explore peaceful forests"
}

];

let current = 0;

const slider = document.getElementById("slider");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const dots = document.querySelectorAll(".dot");

function showSlide(index){

    slider.src = slides[index].img;
    title.innerText = slides[index].title;
    desc.innerText = slides[index].desc;

    dots.forEach(dot =>
        dot.classList.remove("active")
    );

    dots[index].classList.add("active");
}

function nextSlide(){

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);
}

function prevSlide(){

    current--;

    if(current < 0){
        current = slides.length - 1;
    }

    showSlide(current);
}

function currentSlide(index){

    current = index;
    showSlide(current);
}

setInterval(nextSlide,3000);