// 181. Знайти елемент на сторінці за його 
// унікальним id за допомогою document.getElementById.
var h1 = document.getElementById("unik")
console.log(h1)

// 182. Знайти всі елементи з певним класом за 
// допомогою document.querySelectorAll.
var divas = document.querySelectorAll(".all")
console.log(divas)

// 183. Отримати перший елемент, що відповідає складному 
// CSS-селектору, через document.querySelector.
var first = document.querySelector("ul li")
console.log(first)

// 184. Прочитати текстовий контент елемента за 
// допомогою властивості textContent.
console.log(h1.textContent)

// 185. Змінити внутрішній HTML-код елемента за 
// допомогою innerHTML.


// 186. Отримати значення атрибута (наприклад, 
// href у посилання) через метод getAttribute.
var link = document.getElementById("link")
console.log(link.getAttribute("href"))

// 187. Змінити або додати атрибут елементу за 
// допомогою setAttribute.


// 188. Видалити атрибут з елемента за допомогою 
// removeAttribute.


// 189. Додати CSS-клас до елемента, використовуючи 
// element.classList.add.


// 190. Видалити CSS-клас з елемента за допомогою 
// element.classList.remove.


// 189. Додати CSS-клас до елемента, використовуючи element.classList.add.
let p2 = document.querySelector("#elem");
p2.classList.add("hello");
let s = document.querySelector(".hello")
console.log(s)

// 190. Видалити CSS-клас з елемента за допомогою element.classList.remove.
p2.classList.remove("hello");
console.log(p2)
