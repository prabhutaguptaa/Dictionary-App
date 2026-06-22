const enterTxt=document.querySelector("#etr-wrd");
const searchBtn=document.querySelector("#search");
const result=document.querySelector(".fetching");
const form=document.querySelector("form");


form.addEventListener("submit",(e)=>{
    e.preventDefault();
    getWordInfo(form.elements[0].value);
});

const getWordInfo=async (word)=>{
    const response= await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
const data=await response.json();
result.innerHTML=`<h2>${data[0].meanings[0].definitions[0].definition}</h2><br></br> <pre>    Synonym  </pre><h3>${data[1].meanings[0].synonyms[1]}</h3>`;
console.log(data);
}