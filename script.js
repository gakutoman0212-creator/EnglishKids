const letters = [
["A","Apple","りんご"],
["B","Bear","くま"],
["C","Cat","ねこ"],
["D","Dog","いぬ"],
["E","Elephant","ぞう"],
["F","Fish","さかな"],
["G","Grape","ぶどう"],
["H","House","いえ"],
["I","Ice Cream","アイス"],
["J","Juice","ジュース"],
["K","King","おうさま"],
["L","Lion","ライオン"],
["M","Monkey","さる"],
["N","Notebook","ノート"],
["O","Orange","オレンジ"],
["P","Panda","パンダ"],
["Q","Queen","じょおう"],
["R","Rabbit","うさぎ"],
["S","Sun","たいよう"],
["T","Tiger","トラ"],
["U","Umbrella","かさ"],
["V","Violin","バイオリン"],
["W","Water","みず"],
["X","Xylophone","もっきん"],
["Y","Yellow","きいろ"],
["Z","Zebra","しまうま"]
];

let current = 0;
let score = 0;

function showLetter() {
    document.getElementById("letter").innerText = letters[current][0];
    document.getElementById("word").innerText = letters[current][1];
    document.getElementById("meaning").innerText = letters[current][2];
    document.getElementById("question").innerText =
        letters[current][1] + " の最初の文字は？";
}

function nextLetter() {
    current++;
    if(current >= letters.length) current = 0;
    showLetter();
}

function prevLetter() {
    current--;
    if(current < 0) current = letters.length - 1;
    showLetter();
}

function speakWord() {
    let speech = new SpeechSynthesisUtterance(
        letters[current][1]
    );
    speech.lang = "en-US";
    speechSynthesis.speak(speech);
}

function checkAnswer() {
    let answer =
        document.getElementById("answer").value.toUpperCase();

    if(answer === letters[current][0]) {
        document.getElementById("result").innerText =
            "〇 正解！";
        score++;
    } else {
        document.getElementById("result").innerText =
            "× 不正解";
    }

    document.getElementById("score").innerText = score;
}

showLetter();