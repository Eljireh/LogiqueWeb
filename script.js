let reminder_btn = document.getElementById("reminder-btn");

let reminder = document.getElementById("reminder");

let and = document.getElementById("and-logic");
let or = document.getElementById("or-logic");
let not = document.getElementById("not-logic");

let xor = document.getElementById("xor-logic");

let nand = document.getElementById("nand-logic");
let nor = document.getElementById("nor-logic");
let xnor = document.getElementById("xnor-logic");

let box_1 = document.getElementById("box-one");
let box_2 = document.getElementById("box-two");

const LOGIC_LIST = ["ET : Vrai s'il y a tout.",
    "OU : Vrai s'il y a au moins un.",
    "NON : Inversion.",
    "XOR : Vrai s'il y a un seul.",
    "NAND : Inverse de ET.",
    "NOR : Inverse de OU.",
    "XNOR : Inverse de XOR."]

box_1.checked = false;
box_2.checked = false;

function invert(value) {
    if (value == 1) {
        return 0;
    }
    return 1;
}

function translation() {
    box_1 = document.getElementById("box-one").checked;
    box_2 = document.getElementById("box-two").checked;

    if (box_1 && box_2) {
        and.textContent = "ET : 1";
        or.textContent = "OU : 1";
        not.textContent = "NON : 0, 0";
        xor.textContent = "XOR : 0";
    }
    else if (box_1 || box_2) {
        and.textContent = "ET : 0";
        or.textContent = "OU : 1";
        xor.textContent = "XOR : 1";
        
        if (box_1) {
            not.textContent = "NON : 0, 1";
        }
        else if (box_2) {
            not.textContent = "NON : 1, 0";
        }

    }
    else {
        and.textContent = "ET : 0";
        or.textContent = "OU : 0";
        not.textContent = "NON : 1, 1";
        xor.textContent = "XOR : 0";
    }

    nand.textContent = "NAND : " + String(invert(Number(and.textContent[and.textContent.length-1])));
    nor.textContent = "NOR : " + String(invert(Number(or.textContent[or.textContent.length-1])));
    xnor.textContent = "XNOR : " + String(invert(Number(xor.textContent[xor.textContent.length-1])));

}

function get_reminder() {
    if (reminder.children[0].textContent == "") {
        for (let i = 0; i < reminder.childElementCount; i++) {
            reminder.children[i].textContent = LOGIC_LIST[i];
        }
    }
    else {
        for (let i = 0; i < reminder.childElementCount; i++) {
            reminder.children[i].textContent = "";
        }
    }
}

box_1.onclick = translation;
box_2.onclick = translation;

reminder_btn.onclick = get_reminder;