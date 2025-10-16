document.getElementById("sumbit").addEventListener("click", function () {
    let navn = document.getElementsById("input").value;

    document.getElementById("utskrift").innerHTML = `Hei, ${navn}` 
})