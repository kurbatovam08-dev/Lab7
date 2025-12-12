let button1 = document.querySelector('#btn1');
let txt = document.querySelector('#txt1');

button1.addEventListener('click', () => {
  a = Number(document.querySelector('#inp1').value);
  b = Number(document.querySelector('#inp2').value);
  c = a + b;

  txt.innerHTML = "Результат " + c;
});


let button2 = document.querySelector('#btn2');
button2.addEventListener('click', addCircle);

function addCircle() {
  let newCircle = document.createElement('div');
  task2.appendChild(newCircle);
  newCircle.classList.add('circle');
}
