function startPrank(){

document.body.classList.add("flash");

if(navigator.vibrate){
    navigator.vibrate([300,100,300,100,700]);
}

document.body.innerHTML = `
<div class="center">
    <h1>⚠️ ҚҰРЫЛҒЫ ҚҰЛЫПТАЛАДЫ</h1>
    <p>90 секунд ішінде қорғаныс кодын енгізіңіз</p>
    <h2 id="timer">01:30</h2>
    <input type="password" id="passInput" placeholder="Қорғаныс коды">
    <p id="error" style="color:red; height:20px;"></p>
</div>
`;

let time = 90;
let timer = document.getElementById("timer");
let input = document.getElementById("passInput");
let error = document.getElementById("error");

const correctPassword = "606LOL";

input.addEventListener("input", function(){
    if(input.value === correctPassword){
        showPrank();
    } else {
        error.innerText = "Қате код!";
    }
});

let countdown = setInterval(()=>{

    time--;

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    timer.innerText = "0" + minutes + ":" + seconds;

    if(time <= 0){
        clearInterval(countdown);
        showPrank();
    }

},1000);

function showPrank(){
    clearInterval(countdown);
    document.body.classList.remove("flash");

    document.body.innerHTML = `
    <div class="center" style="color:white;">
        <h1>😂 ПРАНК!</h1>
        <p>606LOL дұрыс код екен 😎</p>
    </div>
    `;
}

}