const screen = document.getElementById("screen");
const numbers = document.getElementsByClassName("num");
const operator = document.getElementsByClassName("oper");
const del = document.getElementById("del");
const equal = document.getElementById("equal");

let firstNum = null;
let oper = null;
let lastNum = null;

[...numbers].forEach((elem) => {
  elem.addEventListener("click", () => {
    screen.textContent += elem.textContent;
    let x = screen.textContent.split(oper);
    lastNum = x[1];
    console.log(lastNum);
  });
});

[...operator].forEach((elem) => {
  elem.addEventListener("mousedown", (e) => {
    if (!oper || screen.textContent.endsWith(oper)) {
      if (screen.textContent.endsWith(oper)) {
        screen.textContent = firstNum + e.target.textContent;
      } else {
        firstNum = screen.textContent;
        screen.textContent += e.target.textContent;
      }
      oper = e.target.textContent;
    }
  });
});

del.addEventListener("mousedown", (e) => {
  screen.textContent = screen.textContent.slice(
    0,
    screen.textContent.length - 1,
    1
  );
});
equal.addEventListener("mousedown", (e) => {
  switch (oper) {
    case "+":
      screen.textContent = +firstNum + +lastNum;
      oper = null;
      break;
    case "*":
      screen.textContent = +firstNum * +lastNum;
      oper = null;
      break;
    case "/":
      screen.textContent = +firstNum / +lastNum;
      oper = null;
      break;
    case "-":
      screen.textContent = +firstNum - +lastNum;
      oper = null;
      break;
  }
});
