//1 функция для извлечения чисел
const extractNumbers = (str) => {
    const reg = str.match(/\d/g)
    console.log(reg);
    return;
}

extractNumbers("a1fg5hj6") // вернёт [1, 5, 6]

//2 

const fibon = (cur, next) => {
    console.log(cur);
    if(cur === 144) return;
    setTimeout(() => {
    fibon(next, cur + next)
}, 1000)
}
fibon(0, 1)

//3

const BASE_API = ' https://fakestoreapi.com/products'

const api = async() => {
    const response = await fetch(BASE_API)
    if(!response.ok) throw new Error('Ошибка получения данных')
    const data = await response.json()
    const [{title}] = data;
    data.forEach(item => {
        console.log(item.title);
    });
    
    
}
api()

//4

const parent = document.querySelector('.colors')

parent.onclick = (e) => {
    if(e.target.tagName === 'BUTTON') {
       document.body.style.backgroundColor = e.target.textContent
    }
}

//5

const btnBlock = document.querySelector('.btn-block')
const block = document.querySelector('.block')

btnBlock.addEventListener('click', () => {
    block.classList.toggle('style')
    
})

//6

const sec = document.querySelector('SPAN')
let count = 0;
const change = () => {
    sec.textContent = count;
    if(count < 100){
    count++;
    setTimeout(() => {
        change()
    }, 100);}
}
change()

//7

const get = document.querySelector('.get-btn')

const info = async() => {
    try {
        const response = await fetch('/test.json')
        if(!response.ok) throw Error(`Ошибка ${response.status}`)
        const data = await response.json()
        console.log(data);
        
    } catch (error) {
      console.error('Ошибка:', error);  
    }
}

info()