// Function utama
function process() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let op = document.getElementById("operation").value;

    let resultBox = document.getElementById("result");

    // Percabangan switch-case
    switch (op) {
        case "add":
            resultBox.innerHTML = "Hasil: " + tambah(num1, num2);
            break;

        case "sub":
            resultBox.innerHTML = "Hasil: " + kurang(num1, num2);
            break;

        case "mul":
            resultBox.innerHTML = "Hasil: " + kali(num1, num2);
            break;

        case "div":
            if (num2 === 0) {
                resultBox.innerHTML = "Tidak bisa dibagi 0!";
            } else {
                resultBox.innerHTML = "Hasil: " + bagi(num1, num2);
            }
            break;

        case "even":
            resultBox.innerHTML = tampilkanGenap();
            break;

        default:
            resultBox.innerHTML = "Operasi tidak valid!";
    }
}

// ==== FUNCTION OPERASI MATEMATIKA =====
function tambah(a, b) { return a + b; }
function kurang(a, b) { return a - b; }
function kali(a, b) { return a * b; }
function bagi(a, b) { return a / b; }

// ==== PERULANGAN FOR + WHILE + MAP =====
function tampilkanGenap() {
    let arr = [];

    // Perulangan for → mengisi array 1–30
    for (let i = 1; i <= 30; i++) {
        arr.push(i);
    }

    // map + kondisi if → ambil angka genap
    let evenNumbers = arr.map(n => (n % 2 === 0 ? n : null));

    // while → hapus nilai null
    let clean = [];
    let i = 0;

    while (i < evenNumbers.length) {
        if (evenNumbers[i] !== null) {
            clean.push(evenNumbers[i]);
        }
        i++;
    }

    return "Bilangan genap (1–30): " + clean.join(", ");
}
