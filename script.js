async function getsongs(){
let a = await fetch ("http://127.0.0.1:3000/songs/")//fetch returns a response obj so awiat is used 
let response = await a.text();//response obj is converted to text 
let div =document.createElement("div")//its just string so to acesss it like dom put it inside a div
div.innerHTML=response;
let as=div.getElementsByTagName("a")
let songs=[]

for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if(element.href.endsWith(".mp3")){
        songs.push(element.href)
    }
    
}
return songs;

}
async function main(){
    let songs=await getsongs()//sice getsongs function returns a promise await needs to be used 
    console.log(songs)
    let songul=document.querySelector(".songList").getElementsByTagName("ul")[0]
   for (const song of songs) {
    let file = song.split("/").pop();      // get last path segment / splts in ito seperate ssegments and pop gives the last element 
    file = decodeURIComponent(file);       // decode %20 etc.
    file = file.replace("\\songs\\", "");  // remove the \songs\ prefix

    songul.innerHTML = songul.innerHTML + `<li>${file}</li>`;
}


    //play thr first song 
    var audio=new Audio(songs[0]);
    // audio.play();


}
main()