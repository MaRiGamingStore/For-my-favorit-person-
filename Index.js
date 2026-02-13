<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Special for Lia</title>
    <style>
        /* Background Sunset kasta Sultan */
        body {
            margin: 0;
            padding: 0;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #7028e4 100%);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow: hidden;
            color: #333;
        }

        .container {
            background: rgba(255, 255, 255, 0.9);
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.2);
            width: 85%;
            max-width: 450px;
            text-align: center;
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255,255,255,0.5);
            position: relative;
        }

        /* Heart Trigger yang Berdetak */
        #heartTrigger {
            font-size: 100px;
            cursor: pointer;
            display: inline-block;
            animation: heartbeat 1.2s infinite;
            transition: 0.3s;
        }
        @keyframes heartbeat {
            0% { transform: scale(1); }
            20% { transform: scale(1.15); }
            40% { transform: scale(1); }
            60% { transform: scale(1.15); }
            100% { transform: scale(1); }
        }

        /* Text Animation */
        .text-part {
            display: none;
            opacity: 0;
            margin-bottom: 15px;
            font-size: 15px;
            line-height: 1.7;
            text-align: left;
        }

        .fade-in { animation: fadeIn 1.5s forwards; }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Group Buttons */
        .buttons {
            display: none;
            justify-content: center;
            gap: 15px;
            margin-top: 25px;
            height: 50px;
            position: relative;
        }

        button {
            padding: 10px 25px;
            border: none;
            border-radius: 12px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
        }

        #btnMau { background: #ff4d6d; color: white; box-shadow: 0 4px 10px rgba(255,77,109,0.3); }
        #btnGak { background: #9e9e9e; color: white; position: absolute; }

        /* Wish Section */
        #wishSection {
            display: none;
            margin-top: 20px;
        }
        textarea {
            width: 100%;
            border-radius: 10px;
            border: 1px solid #ddd;
            padding: 10px;
            font-family: inherit;
            resize: none;
        }
    </style>
</head>
<body>

<audio id="backsound" loop>
    <source src="https://www.bensound.com/bensound-music/bensound-love.mp3" type="audio/mpeg">
    Your browser does not support the audio element.
</audio>

<div class="container" id="mainCard">
    <div id="heartTrigger" onclick="startApp()">💖</div>
    <h2 id="title" style="display:none; color: #d81b60; margin-top: 0;">Happy Valentine, Lia... ✨</h2>

    <div id="messageArea">
        <p class="text-part" id="p1">Jujur, semalem sebenernya aku bukan cuma geli tp agak 'panas' juga liat orang caper ke kamu di Lemo itu.</p>
        <p class="text-part" id="p2">Tapi pas kamu pilih nyusul aku ke AU, aku seneng bgt dan langsung ilang panasnya...</p>
        <p class="text-part" id="p3">...apalagi pas kamu bilang uninstall aplikasinya, aku lega bgt 🤭, aku malah jadi ngerasa tenang banget.</p>
        <p class="text-part" id="p4">Makasih ya udah lebih milih nyusul aku ke AU daripada dengerin yang gak jelas di sana.</p>
        
        <p class="text-part" id="p5" style="font-weight: 500; border-top: 1px solid #eee; padding-top: 10px;">Sampai sekarang suara kamu yang semalem masih terngiang-ngiang terus, soalnya manis banget kalau didenger langsung.</p>
        <p class="text-part" id="p6">Nanti kalau kamu lagi santai atau nggak sibuk, kita sesekali ngobrol lewat call WA aja yuk? Biar lebih privat aja suasananya.</p>
        
        <p class="text-part" id="p7">Oya, karena hari ini Valentine... kira-kira kamu mau apa? Apa ada hal yang lagi kamu inginkan sekarang? Kabarin aku ya...</p>
    </div>

    <div class="buttons" id="btnGroup">
        <button id="btnMau" onclick="showWish()">Mau!</button>
        <button id="btnGak" onmouseover="lari()">Gak Mau</button>
    </div>

    <div id="wishSection">
        <p style="color: #d81b60; font-weight: bold;">Ketik keinginan kamu di bawah ya... 🥰</p>
        <textarea id="userInput" rows="3" placeholder="Contoh: Pengen nobar lagi..."></textarea>
        <button onclick="kirimPesan()" style="background: #4caf50; color: white; margin-top: 15px; width: 100%;">Kirim ke Kak Mar</button>
    </div>
</div>

<script>
    function startApp() {
        // Play Audio pas klik Hati
        var audio = document.getElementById("backsound");
        audio.play().catch(function(error) {
            console.log("Autoplay dicegah, tapi harusnya jalan karena klik user.");
        });

        // Transisi Visual
        document.getElementById('heartTrigger').style.display = 'none';
        const title = document.getElementById('title');
        title.style.display = 'block';
        title.classList.add('fade-in');
        
        // Timer teks muncul satu per satu (Perfect Timing)
        showText('p1', 1500);
        showText('p2', 4500);
        showText('p3', 7500);
        showText('p4', 11000);
        showText('p5', 15000); 
        showText('p6', 19000);
        showText('p7', 23000);
        
        setTimeout(() => {
            const btn = document.getElementById('btnGroup');
            btn.style.display = 'flex';
            btn.classList.add('fade-in');
        }, 25000);
    }

    function showText(id, delay) {
        setTimeout(() => {
            const el = document.getElementById(id);
            if(el) {
                el.style.display = 'block';
                el.classList.add('fade-in');
            }
        }, delay);
    }

    function lari() {
        const btn = document.getElementById('btnGak');
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 50);
        btn.style.left = x + 'px';
        btn.style.top = y + 'px';
    }

    function showWish() {
        document.getElementById('title').innerText = "Valentine's Wish";
        document.getElementById('messageArea').style.display = 'none';
        document.getElementById('btnGroup').style.display = 'none';
        document.getElementById('wishSection').style.display = 'block';
    }

    function kirimPesan() {
        const wishes = document.getElementById('userInput').value;
        if(wishes.trim() === "") {
            alert("Isi dulu dong, Lia... 😊");
            return;
        }
        alert("Makasih ya Lia, nanti aku beresin! 🥰");
        // Kamu bisa arahkan ke WhatsApp di sini
        // window.location.href = `https://wa.me/628XXXXXXXXXX?text=Kak Mar, aku mau: ${wishes}`;
    }
</script>

</body>
</html>
