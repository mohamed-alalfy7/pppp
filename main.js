// egypt -=20
// suria-=15
// palestine-=10

// let country = 'iraq'
// let price = 100;

// if (country == 'egypt') {
//     price -= 20;
// } else if (country == 'suria') {
//     price -= 15;
// } else if (country == 'palestine') {
//     price -= 10;
// } else {
//     price -= 5
// }
// console.log(`the price is ${price}`)

// function num(num1, num2, num3) {
//     console.log(num1 + num2 + num3)
//     console.log(num1 * num2 * num3)
//     console.log(num1 - num2 - num3)
//     console.log(num1 / num2 / num3)
// }
// num(10, 30, 20);

// function num(...nums) {
//     let result = 0;
//     for (let i = 0; i < nums.length; i++) {
//         result += nums[i];
//     }
//     return result;
// }
// console.log(num(10, 20, 30, 40, 50, 60, 70, 80))

// function num(...nums) {
//     let result = 0;
//     for (i = 0; i < nums.length; i++)
//         result += nums[i]
//     return result;
// }
// num(122, 344, 445, 22, 33, 22)
// if (num >= 100000000) {
//     console.log('great')
// } else {
//     console.log('badd luck')
// }

// let names = ['mohamed', 'mahmoud', 'ahmed', 'mostafa', 'mmm']
// names.forEach(function (element) {
//     if (element.length == 5)
//         console.log(element)
// })

// let num = [20, 40.50, 60]
// let newarray = num.map(function (element) {
//     return element + element;

// }
// )
// console.log(newarray)

// let num = [17, 4, 566, 43, 344];

// let newarray = num.filter(function (element) {
//     let element = 100;
// })
// console.log(newarray)
// let max = num.reduce(function (current, next) {
//     return current > next ? current : next;
// })
// console.log(max)

// let names = ['hello', 'gedo']
// console.log(names.join(' '))

// let element = document.createElement('H1');
// element.innerHTML = ('osama');
// document.body.appendChild(element)

// let div = document.createElement('div');
// let H1 = document.createElement('H1');
// H1.innerHTML = ('Hello');
// let p = document.createElement('p');
// p.innerHTML = ('good gedo')

// div.appendChild(H1)
// div.appendChild(p)

// document.body.appendChild(div)

// let div = document.createElement('div');
// let h1 = document.createElement('h1');
// h1.innerHTML = ('title');
// let Div = document.createElement('div');
// let link = document.createElement('a');
// link.href = "https://www.google.com/"
// link.innerHTML = ('google')
// let p = document.createElement('p')
// p.innerHTML = ('test')


// div.append(h1, Div, link, p)

// document.body.appendChild(div)

// إنشاء العنوان


// let element = document.createElement('h1');
// element.style.cssText = 'background-color:red'
// // element.style.backgroundColor = ('red');
// // element.style.padding = ('12px')
// // element.style.borderRadius = ('5px')
// element.innerHTML = ('hello-geedoo');

// document.body.appendChild(element)

// let element = document.createElement('p');
// element.innerHTML = ('click-Me')
// // element.onclick = function () {
// //     console.log('hello-Gedo')
// // }
// element.addEventListener('click', function () {
//     console.log('hello-Gedo')
// })
// document.body.appendChild(element)

const passwordEl = document.getElementById('password');
const lengthEl = document.getElementById('length');
const lengthValueEl = document.getElementById('length-value');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const copyBtn = document.querySelector('.copy');

const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numbersChars = '0123456789';
const symbolsChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function generatePassword() {
    let password = '';
    let availableChars = '';
    const length = lengthEl.value;

    if (uppercaseEl.checked) {
        availableChars += uppercaseChars;
    }
    if (lowercaseEl.checked) {
        availableChars += lowercaseChars;
    }
    if (numbersEl.checked) {
        availableChars += numbersChars;
    }
    if (symbolsEl.checked) {
        availableChars += symbolsChars;
    }

    if (availableChars.length === 0) {
        alert('Please select at least one option.');
        return '';
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        password += availableChars[randomIndex];
    }

    return password;
}

generateBtn.addEventListener('click', () => {
    const newPassword = generatePassword();
    passwordEl.value = newPassword;
});

lengthEl.addEventListener('input', () => {
    lengthValueEl.innerText = lengthEl.value;
});

function copyPassword() {
    passwordEl.select();
    document.execCommand('copy');
    alert('Password copied to clipboard!');
}

lengthValueEl.innerText = lengthEl.value;