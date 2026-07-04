
const mainHeading = document.getElementById('main-heading');
console.log('Task 1a - Main Heading:', mainHeading.textContent);

const subText = document.getElementById('sub-text');
console.log('Task 1b - Sub Text:', subText.textContent);


const colorListItems = document.querySelectorAll('#color-list li');
console.log('Task 1c - Number of items in color-list:', colorListItems.length)

const messagePara = document.getElementById('message');
messagePara.textContent = "Hello from JavaScript!";

const infoPara = document.getElementById('info');
infoPara.textContent = "This information has been updated.";



const colorBox = document.getElementById('color-box');
colorBox.style.color = "blue";

const highlightPara = document.getElementById('highlight');
highlightPara.style.backgroundColor = "yellow";

const textSizePara = document.getElementById('text-size');
textSizePara.style.fontSize = "24px";
textSizePara.style.color = "red";