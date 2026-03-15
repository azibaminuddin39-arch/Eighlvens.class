// --- DATA JADWAL PIKET (Silakan Ganti Namanya Sesuai Kelasmu) ---
        const dataPiket = {
            "Senin": ["Nama Murid 1", "Nama Murid 2", "Nama Murid 3", "Nama Murid 4", "Nama Murid 5", "Nama Murid 6"],
            "Selasa": ["Nama Murid 7", "Nama Murid 8", "Nama Murid 9", "Nama Murid 10", "Nama Murid 11", "Nama Murid 12"],
            "Rabu": ["Nama Murid 13", "Nama Murid 14", "Nama Murid 15", "Nama Murid 16", "Nama Murid 17", "Nama Murid 18"],
            "Kamis": ["Nama Murid 19", "Nama Murid 20", "Nama Murid 21", "Nama Murid 22", "Nama Murid 23", "Nama Murid 24"],
            "Jumat": ["Nama Murid 25", "Nama Murid 26", "Nama Murid 27", "Nama Murid 28", "Nama Murid 29", "Nama Murid 30"]
        };

        // Fungsi Membuka Modal
        function bukaModalPiket() {
            document.getElementById('piket-modal').classList.add('show');
            tampilkanPiket('Senin'); // Langsung buka hari Senin saat pertama diklik
        }

        // Fungsi Menutup Modal
        function tutupModalPiket() {
            document.getElementById('piket-modal').classList.remove('show');
        }

        // Fungsi Menampilkan Nama Sesuai Hari
        function tampilkanPiket(hari) {
            // 1. Ubah warna tombol tab hari yang sedang diklik
            const tombolTabs = document.querySelectorAll('.tab-btn');
            tombolTabs.forEach(tombol => {
                tombol.classList.remove('active');
                if (tombol.innerText === hari) {
                    tombol.classList.add('active');
                }
            });

            // 2. Kosongkan isi daftar yang lama, lalu isi dengan nama dari hari yang baru
            const wadahNama = document.getElementById('tempat-nama-piket');
            wadahNama.innerHTML = ''; // Kosongkan dulu

            dataPiket[hari].forEach(nama => {
                const elemenCard = document.createElement('div');
                elemenCard.className = 'piket-name-card';
                elemenCard.innerText = nama;
                wadahNama.appendChild(elemenCard);
            });
        }