function RollDice(){
    const numD = document.getElementById("numD").value;
    const diceresult = document.getElementById("diceresult");
    const diceimg = document.getElementById("diceimg");
    const values = []; 
    const images = [];
    for(let i = 0 ; i < numD ; i++){
const value = Math.floor(Math.random() * 6 ) + 1;
values.push(value);
images.push(`<img src="Images/roll${value}.png" alt="not showing ${value}">`);

    }

   diceresult.textContent =`dice ${values.join(',')}`
   diceimg.innerHTML = images.join(" ");
}