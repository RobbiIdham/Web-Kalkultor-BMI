function hitungBmi() {
  const name = document.getElementById("name");
  const bb = document.getElementById("bb");
  const tb = document.getElementById("tb");
  const hasil = document.getElementById("hasil");
  const kategori = document.getElementById("kategori");
  const keterangan = document.getElementById("keterangan");
  const nameValue = name.value;
  const bbValue = parseFloat(bb.value);
  const tbValue = parseFloat(tb.value);

  //   Operasi
  const hasilHitung = bbValue / tbValue ** 2;
  hasil.innerText = hasilHitung.toFixed(1);

  if (hasilHitung < 18.5) {
    kategori.innerText = "Kurang";
    keterangan.innerText = "Berat Badan Anda Kurang";
  } else if (hasilHitung >= 18.5 && hasilHitung <= 24.9) {
    kategori.innerText = "Normal";
    keterangan.innerText = "Berat Badan Anda Ideal";
  } else if (hasilHitung >= 25 && hasil <= 29.9) {
    kategori.innerText = "Over weight";
    keterangan.innerText = "Kelebihan Berat Badan";
  }else if(hasilHitung >=30){{
    kategori.innerText = "Obesitas"
    keterangan.innerText = "Berat Badan Obesitas"
  }}
}
