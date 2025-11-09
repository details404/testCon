import React from 'react';

function App(){
var Btn = () => {

var msg = document.querySelector("#msg");
let num = " 10101101";
msg.innerHTML = '';
let i = 0;
setInterval(() =>{
if(i < num.length){
msg.innerHTML += num[i];
i++;
}

},100)
console.log(301);
}
var Img = {
"width":"50px",
"height":"50px"
}
var Button = {
"width":"50px",
"height":"50px"
}
return(
<>
<div id="msg"></div>
<button onClick={Btn} type="button" style={Button}>
<img src="/images/appleLogo.png" style={Img}/>
</button>
</>
);
}
export default App;