console.log("Lets write Java Script")
console.log("we have done it")

let currentSong = new Audio();//Gloabal Variable
let songs//Global Varibale
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00"
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;

}
async function getSongs() {

    let a = await fetch("http://127.0.0.1:5500/songs/")
    let response = await a.text();//reads the body of the response as **text**

    let div = document.createElement("div")//Creates a fake <div> element in memory.
    div.innerHTML = response;// We put the HTML/text from the songs folder into our fake `<div>`.  
    let as = div.getElementsByTagName("a")//This grabs all <a> tags (hyperlinks) inside that div.
    let songs = []//Creates an empty array where we’ll store the valid `.mp3` file URLs.

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/songs/")[1])//Check if the link’s href (its URL) ends with .mp3 (a music file).
        }
    }
    return songs
}

const playMusic = (track, pause = false) => {
    //let audio = new Audio("/songs/" + track)
    currentSong.src = "/songs/" + track

    if (!pause) {
        currentSong.play();
        play.src = "img/pause.svg"
    }
    //audio.play()

    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00/00:00"

}



async function main() {
    //Get the list of all songs
    songs = await getSongs()
    console.log(songs)
    playMusic(songs[0], true)

    //Show all the songs in The playlists
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li> <img class ="invert" src="img/music.svg" alt="">
           <div class="info">
                     <div>${song.replaceAll("%20", " ")} </div>
                       <div>Shreesh</div>
                      </div>
              <div class="playNow">
                   <span>Play Now</span>
                    <img class ="invert" src="img/play.svg" alt="">
              </div> </li>`;

    }
    // Attach an event listener to each Songs
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
        // console.log(e.getElementsByTagName("div")[0])
    })

    //Attach an event lsitner to play, next and previous
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "img/pause.svg"
        }
        else {
            currentSong.pause()
            play.src = "img/play.svg"
        }
    })

    //Listen for time update event(Geet ko time update vairako xa)
    currentSong.addEventListener("timeupdate", () => {
        console.log(currentSong.currentTime, currentSong.duration)
        document.querySelector(".songtime").innerHTML =
            `${secondsToMinutesSeconds(currentSong.currentTime)}/
    ${secondsToMinutesSeconds(currentSong.duration)}`

        document.querySelector(".circle").style.left =
            (currentSong.currentTime / currentSong.duration) * 100 + "%";
    })

    //Add an event listner to seekbar
    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration) * percent / 100
    })
    //getBoundingClientRect() --> esle le vanxa hami page ma ka xam

    //Add an event listener for hamburger
    document.querySelector(".hamburger").addEventListener("click",()=>{
        document.querySelector(".left").style.left ="0"
        //hamburger ma click garda playlist ie. left side aaunxa (Phone view ma)
    })
//Add an event listener for closing hamburger
document.querySelector(".close").addEventListener("click",()=>{
    document.querySelector(".left").style.left=" -120%"
})



//Add an event listner to previous
previous.addEventListener("click",()=>{
    console.log("Previous Clicked")
        console.log(currentSong)
     let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])

    if((index-1) >= 0)
    {
  playMusic(songs[index-1])
    }
  
    
})

//Add an event listner to next
next.addEventListener("click",()=>{
    console.log("Next Clicked")
    currentSong.pause()
    let index = songs.indexOf(currentSong.src.split("/").slice(-1) [0])
    console.log(songs, index)
    if((index+1) < songs.length ) {
   
  playMusic(songs[index+1])
    }   
  
})

//Add and event to volume
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e=>{
    console.log("setting volume to", e.target.value)
    currentSong.volume = parseInt(e.target.value)/100
}))


}
main()