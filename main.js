// Generate Letters And Added To HTMl
let theLetrs = "abcdefghijklmnopqrstuvwxyz",
    letrsArr = [...theLetrs],
    letrsDiv = document.querySelector(".letters");

letrsArr.forEach(e=>{
    let ltrBox = document.createElement("span"),
        theLetr = document.createTextNode(e);
    ltrBox.classList.add("letter-box");
    ltrBox.appendChild(theLetr);
    letrsDiv.appendChild(ltrBox);
});
// Get Random Word From Random Category

const categoryObj = {
    programming :["php","javascript","go","scala","fortran","r","mysql","python"],
    movies :["prestige","inception","parasite","interstellar","whiplash","memento","coco","Up"],
    people :["albert einstein","hitchcock","alexander","cleopatra","mahatma ghandi"],
    countries :["Iraq","Egypt","palestine","Jordan","qatar","morocco"],
};

let allCategories = Object.keys(categoryObj);
let randomNumForCategories = Math.floor(Math.random()*allCategories.length);
let theRandomCategory = allCategories[randomNumForCategories];
let theRandomCategoryArr = categoryObj[theRandomCategory];
let randomNumForTheRandomCategoryArr = Math.floor(Math.random()*theRandomCategoryArr.length);
let theRandomWord = theRandomCategoryArr[randomNumForTheRandomCategoryArr];

document.querySelector(".game-info .category span").innerHTML = theRandomCategory;
// Array From The Random Word
let theRandomWordToArr = Array.from(theRandomWord)
// Letters Guess Section
let lettersGuessContainer = document.querySelector(".letters-guess");
let wrongAttempts = 0;
let theDraw = document.querySelector(".hangman-draw");
let tmptsCount = document.querySelector(".attempets span");
theRandomWordToArr.forEach(letter=>{
    let box = document.createElement("span");
    if(letter===" "){
        box.className="with-space";
    };
    lettersGuessContainer.appendChild(box);
});
let guessBoxes = document.querySelectorAll(".letters-guess span");
let theStatus = false;
document.addEventListener("click",e=>{
    if(e.target.classList.contains("letter-box")){
        e.target.classList.add("clicked");
        let theClickedLetter = e.target.innerHTML;
        theRandomWordToArr.forEach((l,letterIndex)=>{
            if(RegExp(l,"i").test(theClickedLetter)){
                theStatus = true;
                guessBoxes.forEach((b,boxIndex)=>{
                    if(boxIndex === letterIndex){
                        b.innerHTML = l;
                    };
                });
            }
        })
        if(theStatus === false){
            wrongAttempts++;
            theDraw.classList.add(`wrong-0${wrongAttempts}`);
            tmptsCount.innerHTML = 5-wrongAttempts;
            document.getElementById("wrong-select").play();
            if(wrongAttempts === 5){
                document.querySelectorAll(".letter-box").forEach(e=>{
                    e.classList.add("clicked")
                });
                lostGame();
            }
        }else{
            document.getElementById("right-select").play();
            let myArr = [];
            guessBoxes.forEach(e=>{
                if(e.innerHTML || e.className === "with-space"){
                    myArr.push(e);
                }
            })
            myArr.length === theRandomWordToArr.length ? winGame():"";
        }
        theStatus = false;
    }
})

function lostGame (){
    let div = document.createElement("div");
    let txt = document.createTextNode(`Game Over, The Word Is "${theRandomWord}"`);
    div.appendChild(txt);
    div.className = "lost-game"
    document.body.appendChild(div);
}
function winGame (){
    let div = document.createElement("div");
    let txt = document.createTextNode(`congratulations,You Get The Word Your Score ${(5-wrongAttempts)/5*100}%`);
    div.appendChild(txt);
    div.className = "win-game"
    document.body.appendChild(div);
}
