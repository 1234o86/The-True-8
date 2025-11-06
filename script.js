document.addEventListener('DOMContentLoaded', () => {
    // Definisi elemen DOM
    const questionInput = document.getElementById('questionInput');
    const answerButton = document.getElementById('answerButton');
    const resultContainer = document.getElementById('resultContainer');
    const questionDisplay = document.getElementById('questionDisplay');
    const answerDisplay = document.getElementById('answerDisplay');
    const errorMsg = document.getElementById('errorMsg');
    
    // Daftar kemungkinan jawaban
    const answers = [
        { text: "Pasti", class: "pasti" },
        { text: "Mungkin", class: "mungkin" },
        { text: "Tidak", class: "tidak" }
    ];

    /**
     * Fungsi untuk mendapatkan jawaban acak
     * @returns {Object} Objek jawaban acak dari array 'answers'
     */
    function getRandomAnswer() {
        const randomIndex = Math.floor(Math.random() * answers.length);
        return answers[randomIndex];
    }

    /**
     * Fungsi utama untuk menangani klik tombol
     */
    function getAnswer() {
        const question = questionInput.value.trim();
        
        // 1. Validasi Input
        if (question === "") {
            errorMsg.textContent = "⚠️ Mohon masukkan pertanyaan terlebih dahulu.";
            answerDisplay.innerHTML = '<span class="initial-text">...Menunggu Pertanyaan...</span>';
            answerDisplay.className = 'answer-display';
            questionDisplay.textContent = '';
            return;
        }

        // Hapus pesan error jika ada
        errorMsg.textContent = "";

        // Nonaktifkan tombol selama proses animasi
        answerButton.disabled = true;
        answerButton.textContent = "⏳ Mencari Jawaban...";
        answerButton.classList.add('loading');
        
        // Bersihkan tampilan jawaban sebelumnya
        answerDisplay.className = 'answer-display';
        answerDisplay.innerHTML = '8...8...8...'; // Tampilan saat berputar/berpikir
        questionDisplay.textContent = `Anda bertanya: "${question}"`;

        // 2. Animasi dan Penundaan (Interaktif)
        answerDisplay.classList.add('shaking');

        // Tunggu sebentar untuk animasi "berpikir"
        setTimeout(() => {
            // Hapus animasi goyang
            answerDisplay.classList.remove('shaking');

            // 3. Dapatkan Jawaban Acak
            const randomAnswer = getRandomAnswer();
            
            // 4. Perbarui Tampilan Jawaban
            answerDisplay.textContent = randomAnswer.text.toUpperCase();
            answerDisplay.classList.add(randomAnswer.class);

            // Aktifkan kembali tombol
            answerButton.disabled = false;
            answerButton.textContent = "🎲 Dapatkan Jawaban";
            answerButton.classList.remove('loading');
            
        }, 1500); // Durasi animasi 1.5 detik
    }

    // Event Listener untuk tombol
    answerButton.addEventListener('click', getAnswer);
    
    // Event Listener untuk tombol Enter di input pertanyaan
    questionInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault(); // Mencegah baris baru di textarea
            getAnswer();
        }
    });

    // Inisialisasi: Bersihkan input saat halaman dimuat
    questionInput.value = '';
});

// ... di dalam fungsi getAnswer()
// Ganti baris ini:
// answerDisplay.innerHTML = '8...8...8...'; 
// dengan:
answerDisplay.innerHTML = '<i class="fas fa-sync fa-spin"></i>'; // Ikon berputar

// Ganti baris ini:
// answerDisplay.classList.add('shaking');
// dengan:
answerDisplay.classList.add('thinking');

// ... dan di dalam setTimeout:
// Hapus animasi thinking
answerDisplay.classList.remove('thinking');

// ... di dalam setTimeout
// 3. Dapatkan Jawaban Acak
const randomAnswer = getRandomAnswer();

// Hapus animasi thinking sebelum typewriter
answerDisplay.classList.remove('thinking');

// 4. Perbarui Tampilan Jawaban dengan Typewriter Effect
answerDisplay.textContent = ''; // Kosongkan jawaban
answerDisplay.classList.add(randomAnswer.class); // Terapkan warna

let i = 0;
const finalAnswerText = randomAnswer.text.toUpperCase();
const speed = 100; // Kecepatan ketikan (ms per karakter)

function typeWriter() {
    if (i < finalAnswerText.length) {
        answerDisplay.textContent += finalAnswerText.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        // Aktifkan kembali tombol setelah animasi selesai
        answerButton.disabled = false;
        answerButton.textContent = "🎲 Dapatkan Jawaban";
        answerButton.classList.remove('loading');
    }
}

typeWriter(); // Mulai efek ketikan
// Hapus baris lama yang mengaktifkan/menonaktifkan tombol di sini karena sudah di dalam typeWriter()
// ...