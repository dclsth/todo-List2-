$(document).ready(function() {

    function updateCounters() { //untuk menghitung banyak tugas
        const totalTugas = $('#daftartugas tr').length;
        const tugasSelesai = $('#daftartugas tr.selesai').length;

        $('#totalsemua').text(totalTugas);
        $('#totalselesai').text(tugasSelesai);
        $('#totalaktif').text(totalTugas - tugasSelesai);
    }


    function updateNumbering() { //untuk menghitung ulang nomer
        $('#daftartugas tr:visible').each(function(index) {
            $(this).find('td:first').text(index + 1);
        });
    }
    
    function filterTugas() { //untuk filter dari dropdown
        const filter = $('#filterTugas').val();

        $('#daftartugas tr').each(function() {
            const baris = $(this);
            const selesai = baris.hasClass('selesai');

            switch (filter) {
                case 'selesai':
                    selesai ? baris.fadeIn('fast') : baris.fadeOut('fast');
                    break;
                case 'aktif':
                    !selesai ? baris.fadeIn('fast') : baris.fadeOut('fast');
                    break;
                default: // case 'semua'
                    baris.fadeIn('fast');
                    break;
            }
        });
        
        setTimeout(updateNumbering, 400); 
    }

    $('#tambah').click(function() { //fungsi untuk button tambah
        const namaTugas = $('#tugas').val();

        if (namaTugas !== "") {
            const barisBaru = `
                <tr>
                    <td></td>
                    <td>${namaTugas}</td>
                    <td>
                        <button class="btn btn-success btn-sm mx-1" id="selesai">Selesai</button>
                        <button class="btn btn-danger btn-sm mx-1" id="hapus">Hapus</button>
                    </td>
                </tr>`;

            $(barisBaru).appendTo('#daftartugas').hide(); // Sembunyikan dulu
            $('#tugas').val('');
            updateCounters();
            filterTugas(); // Panggil filter untuk menampilkan baris baru sesuai kondisi
        } else {
            alert("Nama tugas tidak boleh kosong!");
        }
    });
    

    $('#daftartugas').on('click', '#selesai', function() { //fungsi untuk btn selesai & batal
        const barisTugas = $(this).closest('tr');
        barisTugas.toggleClass('selesai');
        
        if (barisTugas.hasClass('selesai')) {
            barisTugas.find('td:nth-child(2)').css('text-decoration', 'line-through').addClass('text-success');
            barisTugas.find('td:nth-child(1)').css('text-decoration', 'line-through').addClass('text-success');
            $(this).text('Batal').removeClass('btn-success').addClass('btn-warning');
        } 
        
        else {
            barisTugas.find('td:nth-child(2)').css('text-decoration', 'none').removeClass('text-success');
            barisTugas.find('td:nth-child(1)').css('text-decoration', 'none').removeClass('text-success');
            $(this).text('Selesai').removeClass('btn-warning').addClass('btn-success');
        }

        updateCounters();
        filterTugas();
    });

    $('#daftartugas').on('click', '#hapus', function() { //fungsi untuk btn hapus
        $(this).closest('tr').fadeOut(500, function() {
            $(this).remove();
            updateCounters();
            updateNumbering();
        });
    });
    
    $('#filterTugas').on('change', filterTugas);
    updateCounters();
});