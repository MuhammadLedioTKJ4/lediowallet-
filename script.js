let saldo = localStorage.getItem("saldo") 
  ? parseInt(localStorage.getItem("saldo")) 
  : 0;

update();

function update() {
  document.getElementById("saldo").innerText = saldo;
  localStorage.setItem("saldo", saldo);
}

function addHistory(text) {
  document.getElementById("history").innerHTML += "<p>• " + text + "</p>";
}

function topUp() {
  let val = parseInt(document.getElementById("topup").value);

  if (!val || val <= 0) {
    alert("Masukkan nominal valid!");
    return;
  }

  saldo += val;
  update();
  addHistory("Top Up +Rp " + val);
  document.getElementById("topup").value = "";
}

function transfer() {
  let nama = document.getElementById("nama").value;
  let val = parseInt(document.getElementById("transfer").value);

  if (!nama || !val) {
    alert("Isi lengkap!");
    return;
  }

  if (val > saldo) {
    alert("Saldo tidak cukup!");
    return;
  }

  saldo -= val;
  update();
  addHistory("Transfer Rp " + val + " ke " + nama);

  document.getElementById("nama").value = "";
  document.getElementById("transfer").value = "";
}

function fitur(nama) {
  alert("Fitur " + nama + " sedang dibuka (demo)");
}