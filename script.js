const songs=[

{
title:"Song One",
artist:"Artist One",
src:"music/song1.mp3",
cover:"images/cover1.jpg"
},

{
title:"Song Two",
artist:"Artist Two",
src:"music/song2.mp3",
cover:"images/cover2.jpg"
},

{
title:"Song Three",
artist:"Artist Three",
src:"music/song3.mp3",
cover:"images/cover3.jpg"
}

];

const audio=document.getElementById("audio");

const title=document.getElementById("title");

const artist=document.getElementById("artist");

const cover=document.getElementById("cover");

const progress=document.getElementById("progress");

const current=document.getElementById("current");

const duration=document.getElementById("duration");

const volume=document.getElementById("volume");

const playIcon=document.getElementById("playIcon");

const playlist=document.getElementById("playlist");

let index=0;

function loadSong(i){

audio.src=songs[i].src;

title.innerHTML=songs[i].title;

artist.innerHTML=songs[i].artist;

cover.src=songs[i].cover;

document.querySelectorAll("li").forEach(li=>li.classList.remove("active"));

if(document.querySelectorAll("li")[i])

document.querySelectorAll("li")[i].classList.add("active");

}

songs.forEach((song,i)=>{

const li=document.createElement("li");

li.innerHTML=song.title+" - "+song.artist;

li.onclick=()=>{

index=i;

loadSong(index);

audio.play();

playIcon.className="fas fa-pause";

};

playlist.appendChild(li);

});

loadSong(index);

function playPause(){

if(audio.paused){

audio.play();

playIcon.className="fas fa-pause";

}

else{

audio.pause();

playIcon.className="fas fa-play";

}

}

function nextSong(){

index++;

if(index>=songs.length) index=0;

loadSong(index);

audio.play();

}

function prevSong(){

index--;

if(index<0) index=songs.length-1;

loadSong(index);

audio.play();

}

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

current.innerHTML=format(audio.currentTime);

duration.innerHTML=format(audio.duration);

});

progress.oninput=()=>{

audio.currentTime=progress.value;

};

volume.oninput=()=>{

audio.volume=volume.value;

};

audio.onended=()=>{

nextSong();

};

function format(time){

if(isNaN(time)) return "0:00";

let min=Math.floor(time/60);

let sec=Math.floor(time%60);

if(sec<10) sec="0"+sec;

return min+":"+sec;

}