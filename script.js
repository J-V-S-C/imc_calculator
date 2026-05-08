const btnWrite = document.getElementById("btnCalculate")
btnWrite.addEventListener("click", () => {
  let height = document.getElementById("txtHeight").value
  let weight = document.getElementById("txtWeight").value
  let imcTxt = document.getElementById("txtIMC")

  if (!height || !weight) {
    imcTxt.innerHTML = "Altura ou peso inválidos"
    return
  }

  let imc = (weight / (height * height))
  imcTxt.innerHTML = `IMC: ${imc.toFixed(2)}`

  document.querySelectorAll('tbody tr').forEach(tr => {
    tr.classList.remove('active-row');
  });

  let msg = ""
  let rowId = ""
  if (imc < 18.5) {
    msg = "Baixo Peso";
    rowId = "row-under";
  } else if (imc < 25) {
    msg = "Peso Normal";
    rowId = "row-normal";
  } else if (imc < 30) {
    msg = "Sobrepeso";
    rowId = "row-over";
  } else if (imc < 35) {
    msg = "Obesidade";
    rowId = "row-obese";
  } else {
    msg = "Obesidade Extrema";
    rowId = "row-extreme";
  }

  if (rowId) {
    document.getElementById(rowId).classList.add('active-row');
  }

  const stateEl = document.getElementById("txtIMCState");
  if (stateEl) stateEl.innerHTML = `Situação: ${msg}`;
})
