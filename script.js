const drawingArea = document.getElementById('drawing-area');
const clearButton = document.getElementById('clear-button');

let isDrawing = false;
let currentPath = null;
let points = [];

drawingArea.addEventListener('mousedown', (event) => {
    isDrawing = true;
    const { offsetX, offsetY } = event;
    points = [`${offsetX},${offsetY}`];
    
    currentPath = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    currentPath.setAttribute('points', points.join(' '));
    currentPath.style.fill = 'none';
    currentPath.style.stroke = 'black';
    currentPath.style.strokeWidth = '2';
    
    drawingArea.appendChild(currentPath);
});

drawingArea.addEventListener('mousemove', (event) => {
    if (isDrawing) {
        const { offsetX, offsetY } = event;
        points.push(`${offsetX},${offsetY}`);
        currentPath.setAttribute('points', points.join(' '));
    }
});

drawingArea.addEventListener('mouseup', () => {
    isDrawing = false;
    currentPath = null;
    points = [];
});

drawingArea.addEventListener('mouseleave', () => {
    if (isDrawing) {
        isDrawing = false;
        currentPath = null;
        points = [];
    }
});

clearButton.addEventListener('click', () => {
    drawingArea.innerHTML = '';
});