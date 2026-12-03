let counter = 0;
let countingTimes = null;
const pos = document.querySelector("#pos");
const neg = document.querySelector("#neg");
const h2 = document.querySelector("#p");
const h1 = document.querySelector("#h1");
const counterBox = document.querySelector("#counterBox");
const clear = document.querySelector("#clear");
const taskAddBtn = document.querySelector("#taskAddBtn");
const addedTask = document.querySelector("#addedTask");
const roses = document.querySelectorAll(".rose");
const List = document.querySelector("#List");
const countsNum = document.querySelector("#countsNum");
const countsText = document.querySelector("#countsText");
const btns = document.querySelectorAll('button');
const aud = document.querySelector("#aud");

btns.forEach((button) => {
button.addEventListener("click" , 
function () {
 aud.currentTime = 1;
 aud.play();
}); });

function addAnimation() {
  counterBox.classList.remove("addedClass");
  void counterBox.offsetWidth;
  counterBox.classList.add("addedClass");
  h2.textContent = `Click m○re : ${counter}`;
};

function clockwiseRotation() {
  roses.forEach((rose) => {
    rose.classList.remove("oppositeRotationClass");
    rose.classList.add("rotateClockwiseClass");
  });
};
function oppositeRotation() {
  roses.forEach((rose) => {
    rose.classList.remove("rotateClockwiseClass");
    rose.classList.add("oppositeRotationClass");
  });
};
function removeAnimation() {
  roses.forEach((rose) => {
    rose.classList.remove("rotateClockwiseClass");
    rose.classList.remove("oppositeRotationClass");
  });
};
function utter() {
  const speech =
    new SpeechSynthesisUtterance(counter);
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
};
  
  countsNum.addEventListener("input",() => {
    if (countsNum.value.trim() === "") {
      countingTimes = null;
      countsText.textContent = `Counts: none`;
    }
    else {
      countingTimes = Number(countsNum.value);
  countsText.textContent = `Counts: ${countingTimes}`;
    }
    });

neg.addEventListener("click", () => {
  counter--;
  if (countingTimes !== null && counter === countingTimes) {
  alert(`You did it! ${counter}🤩🎉`);
}
  addAnimation();
  oppositeRotation();
  utter();
});

pos.addEventListener("click", () => {
  counter++;
  if (countingTimes !== null && counter === countingTimes) {
  alert(`You did it! ${counter}🤩🎉`);
}
  addAnimation();
  clockwiseRotation();
  utter();
  

});

clear.addEventListener("click", () => {
  counter = 0;
    counterBox.classList.remove("addedClass");
  removeAnimation();
  h2.textContent = `Click m○re : ${counter}`;
});

function addTask() {
  
  let newTask = prompt("Add your task:", "coins");
  if (newTask === "" || newTask === null) {
    addedTask.textContent = `You added nothing!`;
  }
  else {
    let trimmedTask = newTask.trim().toLowerCase();
    addedTask.textContent = `The current task:
  ${trimmedTask}`;
    const option = document.createElement("option");
option.textContent = trimmedTask;
option.value = trimmedTask;
List.appendChild(option);
  }
}
taskAddBtn.addEventListener("click",() => {
  addTask();
});

  List.addEventListener("change", () => {
    addedTask.textContent = `The current task:\n${List.value}`;
});



/*
 experments section 

*/
 
