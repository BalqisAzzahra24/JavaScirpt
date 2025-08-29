function proses() {
  const saldo = 1000000;
  const menu = document.getElementById("menu").value;
  const jumlah = document.getElementById("jumlah").value;
  console.log(menu);
  console.log(jumlah);
  const hasil = document.getElementById("hasil");
  const hasiltarik = saldo - jumlah;
  if (menu === "cek") {
    hasil.innerHTML = "Saldo anda adalah " + saldo;
  } else if (menu === "tarik") {
    hasil.innerHTML =
      "Saldo anda adalah " +
      saldo +
      ", anda ingin menarik " +
      jumlah +
      " Sisa saldo adalah " +
      hasiltarik;
  } else if (menu === "setor") {
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const hasilstor = saldo + jumlah;
    hasil.innerHTML =
      "Saldo anda adalah " +
      saldo +
      ", anda ingin menyetor " +
      jumlah +
      " Sisa saldo adalah " +
      hasilstor;
  }
}
