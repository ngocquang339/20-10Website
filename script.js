document.addEventListener('DOMContentLoaded', () => {

    // ======================================================================
    // PHẦN 1: LOGIC ĐIỀU KHIỂN CÁC MÀN HÌNH VÀ HIỆU ỨNG
    // ======================================================================

    // Lấy các element của cả 3 màn hình
    const nameGateScreen = document.getElementById('name-gate-screen');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');

    // Lấy các element tương tác
    const gateForm = document.getElementById('gate-form');
    const gateNameInput = document.getElementById('gate-name-input');
    
    const envelope = document.querySelector('.envelope');
    const cardInitialContent = document.querySelector('.card-content-initial');
    const cardPoem = document.getElementById('card-poem');
    const aboveCardMessage = document.getElementById('above-card-message');
    const nameForm = document.getElementById('name-form');
    const nameInput = document.getElementById('name-input');
    const cardTitle = document.getElementById('card-title');
    const cardSubtitle = document.getElementById('card-subtitle');

    let userDisplayName = ""; // Biến để lưu tên người dùng

    // ======================================================================
    // ⭐️⭐️⭐️ TÙY CHỈNH CÂU THẦN CHÚ VÀ ĐOẠN VĂN Ở ĐÂY ⭐️⭐️⭐️
    // ======================================================================
    const SECRET_NAME = "Em yêu anh"; 
    const POEM_TEXT = "Nhân ngày Phụ nữ Việt Nam 20/10, chúc em bé luôn xinh đẹp, rạng rỡ và hạnh phúc. Em là món quà tuyệt vời nhất trong cuộc đời anh!";
    // ======================================================================


    // --- HIỆU ỨNG TRÁI TIM RƠI ---
    let heartInterval;
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = '♥';
        document.body.appendChild(heart);

        const size = Math.random() * 20 + 10;
        heart.style.fontSize = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 5 + 8}s`;
        heart.style.animationDelay = `${Math.random() * -9}s`;
        heart.style.setProperty('--final-rotation', `${Math.random() * 720 - 360}deg`);
        
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }
    
    heartInterval = setInterval(createHeart, 200);


    // --- XỬ LÝ SỰ KIỆN ---
    // Màn hình 1: Nhập tên chào mừng
    gateForm.addEventListener('submit', (event) => {
        event.preventDefault();
        userDisplayName = gateNameInput.value.trim();
        // Tên cần nhập đúng ở màn hình đầu tiên
        var correctNameNormalized = "03/09/2023";

        if (userDisplayName === correctNameNormalized) {
            // Chuyển sang màn hình 2 (phong bì)
            nameGateScreen.classList.remove('visible');
            nameGateScreen.classList.add('hidden');
            introScreen.classList.remove('hidden');
            introScreen.classList.add('visible');
            
            // Cá nhân hóa lời chào trên thiệp
            cardTitle.textContent = `Gửi tặng em iuuu!`;
            cardSubtitle.textContent = `...một món quà nhỏ. Vui lòng nhập câu thần chú để mở nhé:`;

            // Tự động mở phong bì sau 1 giây
            setTimeout(() => {
                envelope.classList.add('open');
            }, 1000);
        }
        else {
            gateNameInput.style.border = '2px solid red';
            gateNameInput.value = '';
            gateNameInput.placeholder = 'Ngày me & u yêu nhau<3 (dd/mm/yyyy)';
        }
    });

    // Màn hình 2: Nhập tên bí mật (câu thần chú)
    nameForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const enteredName = nameInput.value.trim().toLowerCase();
    const correctNameNormalized = SECRET_NAME.trim().toLowerCase();

    if (enteredName === correctNameNormalized) {
        // ---- BẮT ĐẦU LUỒNG HIỆU ỨNG MỚI ----

        // 1. Làm mờ và ẩn nội dung cũ của thiệp (form, chữ cũ)
        cardInitialContent.style.opacity = '0';

        // 2. Chờ 0.5s cho nội dung cũ mờ đi
        setTimeout(() => {
            cardInitialContent.style.display = 'none'; // Ẩn hẳn đi

            // 3. Hiển thị thông báo "Đúng là bé iu..." ở trên
            aboveCardMessage.textContent = 'Đúng là bé iu của anh rùii!';
            aboveCardMessage.classList.remove('hidden');
            aboveCardMessage.style.opacity = '1';

            // 4. Chờ 2 giây để đọc thông báo
            setTimeout(() => {
                // 5. Làm mờ thông báo đi
                aboveCardMessage.style.opacity = '0';

                // 6. Chờ 0.5s cho thông báo mờ đi rồi bắt đầu typewriter
                setTimeout(() => {
                    // 7. Bắt đầu hiệu ứng typewriter cho đoạn văn mới
                    cardPoem.classList.remove('hidden');
                    const words = POEM_TEXT.split(' ');
                    words.forEach((word, index) => {
                        const wordSpan = document.createElement('span');
                        wordSpan.innerHTML = word + '&nbsp;';
                        wordSpan.classList.add('word');

                        // Tốc độ hiện chữ (0.25s mỗi từ)
                        wordSpan.style.animationDelay = `${index * 0.25}s`; 
                        cardPoem.appendChild(wordSpan);
                    });

                    // 8. Chờ hiệu ứng chữ chạy xong rồi mới chuyển sang màn hình chính
                    const totalAnimationTime = words.length * 250 + 4000; // Tổng thời gian animation + 4s chờ để đọc
                    setTimeout(() => {
                        clearInterval(heartInterval);
                        introScreen.classList.remove('visible');
                        introScreen.classList.add('hidden');
                        mainContent.classList.remove('hidden');
                        mainContent.classList.add('visible');
                        document.body.style.overflow = 'auto';
                        bgMusic.play().catch(e => console.log("User interaction needed for music."));
                    }, totalAnimationTime);

                }, 500); // Thời gian chờ cho thông báo mờ đi

            }, 2000); // Thời gian hiển thị thông báo

        }, 500); // Thời gian chờ cho nội dung cũ mờ đi

    } else {
        // Nếu nhập sai
        nameInput.style.border = '2px solid red';
        nameInput.value = '';
        nameInput.placeholder = 'Sai thần chú ròiii';
    }
});
    // ======================================================================
    // PHẦN 3: LOGIC CHO NỘI DUNG CHÍNH
    // ======================================================================
    const photoGrid = document.querySelector('.photo-grid');
    const toggleMusicBtn = document.getElementById('toggle-music');
    const bgMusic = document.getElementById('bg-music');

    const photoData = [
        { image: 'images/554124265_1529365151812819_6012555297288129036_n.jpg', wish: "Chúc mừng 20/10, cô gái tuyệt vời nhất của anh. Cảm ơn em đã đến và thắp sáng thế giới của anh." },
        { image: 'images/554471202_790576907019122_8259287957785363474_n.jpg', wish: "Với anh, ngày nào có em bên cạnh cũng là ngày đặc biệt. Chúc tình yêu của anh một ngày 20/10 thật hạnh phúc nhé." },
        { image: 'images/565512143_679415705219508_8980431936828669066_n.jpg', wish: "Cảm ơn em đã luôn bên anh, động viên anh mỗi khi anh buồn, là động lực cho anh mỗi khi anh mệt mỏi" },
        { image: 'images/551670818_25266068476320499_4778329118083078300_n.jpg', wish: "Mong mọi thứ sẽ dịu dàng với cô bé của anh, hãy tười cười như thế em nhé<3" }
    ];

    photoData.forEach((data, index) => {
        const box = document.createElement('div');
        box.classList.add('photo-box');
        box.style.animationDelay = `${index * 0.2}s`;
        box.innerHTML = `<div class="photo-container"><img src="${data.image}" alt="Ảnh ${index + 1}"></div><div class="wish-text"><p>${data.wish}</p></div>`;
        photoGrid.appendChild(box);
    });

    let isPlaying = false;
    toggleMusicBtn.addEventListener('click', () => {
        if (isPlaying) { bgMusic.pause(); } else { bgMusic.play(); }
    });
    bgMusic.addEventListener('play', () => { isPlaying = true; toggleMusicBtn.textContent = '🎵'; });
    bgMusic.addEventListener('pause', () => { isPlaying = false; toggleMusicBtn.textContent = '🔇'; });
});