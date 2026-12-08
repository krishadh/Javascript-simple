const items = document.querySelectorAll('.nav-item');
items.forEach((item)=>{
    item.addEventListener('click',(e)=>{
        e.preventDefault();
        items.forEach((i)=> i.classList.remove('active'))
        item.classList.add('active');
    })
})
const toggle = document.querySelector('.switch input');
const logo = document.querySelector('.logo');

toggle.addEventListener('change', function () {
    if (toggle.checked) {
        document.body.classList.remove('light');
        logo.src = 'asset/TaskZen_Logo_Transparent.png';   // dark mode
    } else {
        document.body.classList.add('light');
        logo.src = 'asset/TaskZen_Logo_Light.png';         // light mode
    }
});

const time = document.querySelector('#time');
const dateElement = document.querySelector('#date');

function updateTime() {
    let currentDate = new Date();

    time.textContent = currentDate.toLocaleTimeString('en-us', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    dateElement.textContent = currentDate.toLocaleDateString('en-us', {
        day: 'numeric',
        month: 'short',
        weekday: 'short',
        year: 'numeric'
    });
}

updateTime();
setInterval(updateTime, 1000);
const list = document.querySelector('.lowerlower')
function update(){
    const boxes = document.querySelectorAll('.wowcheck')
    let done = 0;
    boxes.forEach(function(box){
    if(box.checked){
        done++;
    }
})
    document.querySelector('#task .texth').textContent = boxes.length;
    document.querySelector('#completed .texth').textContent = done;
    document.querySelector('#pending .texth').textContent = boxes.length - done;
}
list.addEventListener('change', update);
update();

 const button = document.querySelector('.button');
 button.addEventListener('click',function(){
    const name = prompt("Enter the text");
    if(!name) {return;}
    const row = document.querySelector('.lowerlowercheckbox').cloneNode(true);
    row.querySelector('.wowcheck').checked = false;
    row.querySelector('.wowchecktext').textContent = name;

    const line = document.createElement('div');
    line.className = 'line';
    list.append(row,line);
    update();
 })

update();