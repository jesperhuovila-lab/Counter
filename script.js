let numDisplay = document.getElementById('display-num');
let addNum = document.getElementById('num-btn')

let count = 0;
numDisplay.innerHTML = count;

addNum.addEventListener('click', () => {
    count ++;
    numDisplay.innerHTML = count;

    numDisplay.classList.add('pop')
    setTimeout(() => {
        numDisplay.classList.remove('pop');
    }, 300);
})