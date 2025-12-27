function add() { calculate("+"); }
function subtract() { calculate("-"); }
function multiply() { calculate("*"); }
function divide() { calculate("/"); }

function calculate(operator) {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result;

    switch(operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/":
            if(b === 0) result = "Cannot divide by zero";
            else result = a / b;
            break;
    }

    document.getElementById("result").innerText = "Result: " + result;

    // Append to history
    let historyList = document.getElementById("history");
    let li = document.createElement("li");
    li.innerText = `${a} ${operator} ${b} = ${result}`;
    historyList.appendChild(li);
}
// Fade-in sections on scroll
const sections = document.querySelectorAll('section');

function fadeInOnScroll() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;
        if(sectionTop < triggerPoint) {
            section.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll(); // initial check
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent refresh

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let status = document.getElementById("formStatus");

    if(name === "" || email === "" || message === "") {
        status.style.color = "red";
        status.innerText = "Please fill in all fields!";
        return;
    }

    status.style.color = "green";
    status.innerText = "Message sent successfully! (Demo)";
   
    document.getElementById("contactForm").reset();
});