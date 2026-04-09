document.getElementById('tampilkanBtn').onclick = function () {
    var nama = document.getElementById('nama').value.trim();
    if (nama === "") nama = "(tidak diisi)";

    var kelas = document.getElementById('kelas').value.trim();
    if (kelas === "") kelas = "(tidak diisi)";

    var Ekstrakulikuler = document.getElementByName('Ekstrakulikuler').value;
	if (Ekstrakulikuler === "") Ekstrakulikuler = "(belum terpilih)";
    
	var jadwal = document.getElementByName('jadwal').value;
	if (jadwal=== "") jadwal = "(belum dipilih)";
	
	
    var gender = "";
    var radios = document.getElementsByName('gender');
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            gender = radios[i].value;
            break;
        }
    var setuju = document.getElementById('setuju').checked ? "Ya" : "Tidak";
     var hasilText = "Nama: " + nama + "\nJenis Kelamin: " + gender + "\nEkstrakulikuler" + Ekastrakulikuler + "\njadwal" + jadwal + "\nsetuju" + setuju
    document.getElementById('hasil').innerText = hasilText;
};