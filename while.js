var angka = 1;
var jmlAngkot = 10;
var angkotBeroperasi = 6;

while (angka <= angkotBeroperasi) {
    console.log('Angkot No.', angka, 'beroperasi dengan baik.');
angka++;
}

for (angka = angkotBeroperasi + 1; angka <= jmlAngkot; angka++) {
    console.log('Angkot No.', angka, 'sedang tidak beroperasi.');
}