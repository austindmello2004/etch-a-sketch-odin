const container = document.getElementById('container');

function drawGrid(count){
    container.innerHTML = '';
    for(let i = 0; i < count * count; i++){
        let div = document.createElement('div');
        container.appendChild(div);
    }
    changeColors();
}

drawGrid(16);
changeColors();

function changeColors(){
    const divs = document.querySelectorAll('#container div');
    divs.forEach(div => {
        div.addEventListener('mouseover', () => {
            div.style.backgroundColor = `rgb(${Math.floor(Math.random() * 255) + 1} ${Math.floor(Math.random() * 255) + 1} ${Math.floor(Math.random() * 255) + 1})`;
            const currentOpacity = window.getComputedStyle(div).opacity;
            //div.style.opacity = div.style.opacity -= 0.1
        })
        // div.addEventListener('mouseout', () => {
        //     div.style.backgroundColor = '';
        // })
    })
}

const promptButton = document.getElementById('prompt-button');
promptButton.addEventListener('click', () => {
    let result = prompt('Enter a number between 1 and 100 to change the grid size:', 16);
    result = Math.min(Math.max(parseInt(result), 1), 100);
    if(isNaN(result)){
        alert('Please enter a valid number between 1 and 100.');
        return;
    }
    drawGrid(result);
    let squares = document.querySelectorAll("#container div");
    squares.forEach(square => {
        square.style = `flex: 0 0 calc(100% / ${result});`;
    })
});