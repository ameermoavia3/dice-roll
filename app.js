var button = document.querySelector(".btn-primary");

var dice = document.getElementById("dice");

var rollHistory = document.getElementById("roll-history");


// var historyList = [];

// function rollDice() {

//     var rollResult =  Math.floor(Math.random() * 6) + 1;
//     var diceFace = getDiceFace(rollResult);
//     dice.innerHTML = diceFace;
//     historyList.push(rollResult);
//       updateRollHistory();
// }


// function updateRollHistory() {
//   rollHistory.innerHTML = "";
//   for (let i = 0; i < historyList.length; i++) {
//     const listItem = document.createElement("li");
//     listItem.innerHTML = `Roll ${i + 1}: <span>${getDiceFace(
//       historyList[i]
//     )}</span>`;
//     rollHistory.appendChild(listItem);
//   }
// }


// function getDiceFace(rollResult) {
//   switch (rollResult) {
//     case 1:
//       return "⚀";
//     case 2:
//       return "⚁";
//     case 3:
//       return "⚂";
//     case 4:
//       return "⚃";
//     case 5:
//       return "⚄";
//     case 6:
//       return "⚅";
//     default:
//       return "";
//   }
// }


// button.addEventListener("click", () => {

//   dice.classList.add("roll-animation");

//   setTimeout(() => {
//     dice.classList.remove("roll-animation");
//     rollDice();
//   }, 1000);

// });



var historyList = [];

function getDiceFace(rollResult) {

  switch (rollResult) {
    case 1: return "⚀";
    case 2: return "⚁";
    case 3: return "⚂";
    case 4: return "⚃";
    case 5: return "⚄";
    case 6: return "⚅";

    default:
      return " ";
  }

}


function updateRollHistory() {
  rollHistory.innerHTML = "";

  for (let i = 0; i < historyList.length; i++) {
    const listItem = document.createElement("li");
    listItem.innerHTML = `Roll ${i + 1}: <span> ${getDiceFace(historyList[i])}</span>`;
    rollHistory.appendChild(listItem);

  }
}


function rollDice() {
  var rollResult = Math.floor(Math.random() * 6) + 1;
  var diceFace = getDiceFace(rollResult);
  dice.innerHTML = diceFace;
  historyList.push(rollResult);
  updateRollHistory();
}

button.addEventListener("click", () => {
  dice.classList.add("roll-animation");

  setTimeout(() => {
    dice.classList.remove("roll-animation");
    rollDice();
  }, 1000);

});