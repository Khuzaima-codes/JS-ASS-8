var output = document.getElementById("result");
function displaying(key) {
    output.innerText = output.innerText + key;
}
function deleteAll() {
    output.innerHTML = "";
}
function answer() {
    output.innerText = eval(output.innerText);
}
function del() {
    var lastElement = output.innerText.slice(0, -1);
    output.innerText = lastElement;
}
