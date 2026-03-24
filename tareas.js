function agregar(){
    let input = document.getElementById("inputTarea");
    let texto = input.value;

    let li = document.createElement("li");
    li.textContent = texto;

    document.getElementById("lista").appendChild(li);

    input.value = "";
}
