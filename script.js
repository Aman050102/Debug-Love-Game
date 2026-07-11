// Game states initialization
let gateUnlocked = false;
let jigsawUnlocked = false;
let confessUnlocked = false;
let currentStep = 0;
let hintLevel = 0;

// Typing pointers
let typingActive = false;
let typingTimer = null;
let currentText = "";
let typingCallback = null;

// Jigsaw arrays
let selectedTileIndex = null;
const jigsawLayout = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let jigsawShuffled = [];

// DOM Elements binding
const gameViewport = document.getElementById('gameViewport');
const gameBg = document.getElementById('gameBg');
const pinkPulse = document.getElementById('pinkPulse');
const heartBurst = document.getElementById('heartBurst');
const particleContainer = document.getElementById('particleContainer');

const charLeft = document.getElementById('charLeft');
const charRight = document.getElementById('charRight');
const charCenter = document.getElementById('charCenter');

const popBubbleLeft = document.getElementById('popBubbleLeft');
const popBubbleRight = document.getElementById('popBubbleRight');

const gateOverlay = document.getElementById('gateOverlay');
const loveAnswer = document.getElementById('loveAnswer');
const btnSubmitAnswer = document.getElementById('btnSubmitAnswer');
const btnHint = document.getElementById('btnHint');
const hintBox = document.getElementById('hintBox');
const gateStatusMsg = document.getElementById('gateStatusMsg');

const puzzleOverlay = document.getElementById('puzzleOverlay');
const puzzleBoard = document.getElementById('puzzleBoard');
const btnPreviewJigsaw = document.getElementById('btnPreviewJigsaw');
const btnSolveJigsaw = document.getElementById('btnSolveJigsaw');

const terminalOverlay = document.getElementById('terminalOverlay');
const terminalCard = document.getElementById('terminalCard');
const btnCloseTerminal = document.getElementById('btnCloseTerminal');

const confessOverlay = document.getElementById('confessOverlay');
const btnConfessYes = document.getElementById('btnConfessYes');
const btnConfessNo = document.getElementById('btnConfessNo');
const confessStatusMsg = document.getElementById('confessStatusMsg');

const endingOverlay = document.getElementById('endingOverlay');
const btnRestart = document.getElementById('btnRestart');



const dialogueBox = document.getElementById('dialogueBox');
const dialogueName = document.getElementById('dialogueName');
const dialogueText = document.getElementById('dialogueText');
const dialogueNext = document.getElementById('dialogueNext');

const sceneIndicator = document.getElementById('sceneIndicator');
const progressFill = document.getElementById('progressFill');

// Dialog script array: 24 objects matching the plot
const storyScript = [
  {
    speaker: "ระบบ",
    text: "ยินดีต้อนรับเข้าสู่บันทึกรักดลตรีใจ... กรุณาตอบคำถามไขกุญแจความลับเพื่อเปิดเรื่องราวครับ 🐻🔑🐭",
    bg: "bg_library.jpg",
    left: null,
    right: null,
    center: null,
    leftState: null,
    rightState: null,
    action: "showGate"
  },
  {
    speaker: "ระบบ",
    text: "Debug หัวใจ ยัยสัตวศาสตร์ 🐻เดฟหนุ่มแว่นแสนเนิร์ด & 🐭สาวสัตวศาสตร์สุดลุย",
    bg: "bg_library.jpg",
    left: "bear_academy.jpg",
    right: null,
    center: null,
    leftState: "char-active-left bounce",
    rightState: null,
    action: null
  },
  {
    speaker: "ระบบ",
    text: "แนะนำตัวละคร: พี่หมี (คุมะคุง) ปี 3 วิศวะซอฟต์แวส์ และ น้องหนูยา (เนซึมิจัง) ปี 1 คณะสัตวศาสตร์",
    bg: "bg_library.jpg",
    left: "bear_academy.jpg",
    right: "mouse_academy.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right bounce",
    action: null
  },
  {
    speaker: "บันทึกความทรงจำ",
    text: "ตอนที่ 1: เมื่อ 'Code' รวนเพราะ 'ลูกแมว' 🐱 ณ ห้องสมุดกลางยามเย็น...",
    bg: "bg_library.jpg",
    left: "bear_engineer.jpg",
    right: null,
    center: null,
    leftState: "char-active-left",
    rightState: null,
    action: null
  },
  {
    speaker: "พี่หมี",
    text: "(รัวนิ้วพิมคีย์บอร์ดอย่างเคร่งเครียด)... บั๊กตรงนี้แก้ยากจังแฮะ แรมก็ใกล้จะเต็มแล้วด้วย",
    bg: "bg_library.jpg",
    left: "bear_engineer.jpg",
    right: null,
    center: null,
    leftState: "char-active-left tremble",
    rightState: null,
    action: null
  },
  {
    speaker: "ระบบ",
    text: "ทันใดนั้น มีเสียง แง่ง... แง่ง... เบาๆ ดังมาจากใต้โต๊ะทำงานของพี่หมี",
    bg: "bg_library.jpg",
    left: "bear_engineer.jpg",
    right: null,
    center: null,
    leftState: "char-active-left",
    rightState: null,
    action: null
  },
  {
    speaker: "น้องหนูยา",
    text: "อุ๊ย! ขอโทษค่ะพี่ พอดีน้องหลุดมือหนูมา... เอ๊ะ! อย่าเพิ่งขยับนะตัวเล็ก! 🐭🐱",
    bg: "bg_library.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right bounce",
    action: "showBubbleRight"
  },
  {
    speaker: "พี่หมี",
    text: "อ๊ะ... มีแมวอยู่ใต้โต๊ะจริงๆ ด้วย เดี๋ยวผมช่วยต้อนทางนี้ให้นะครับ!",
    bg: "bg_library.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left bounce",
    rightState: "char-active-right",
    action: "showBubbleLeft"
  },
  {
    speaker: "ระบบ",
    text: "เมื่อจับลูกแมวได้ หนูยาเงยหน้าสบตากับพี่หมีพอดี ดวงตากลมโตของเธอทำเอาแรมการประมวลผลของพี่หมีหมดเกลี้ยงไป 3 วินาที!",
    bg: "bg_library.jpg",
    left: "bear_academy.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-close-left bounce",
    rightState: "char-close-right bounce",
    action: "lockEyes"
  },
  {
    speaker: "บันทึกความทรงจำ",
    text: "ตอนที่ 2: ฟาร์มวัวตัวแปร และกาแฟเชื่อมความสัมพันธ์ ☕",
    bg: "bg_coffeeshop.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right",
    action: null
  },
  {
    speaker: "น้องหนูยา",
    text: "งื้อออพี่หมี... วันนี้หนูไปฝึกงานฟาร์มสัตวศาสตร์มา เหนื่อยมากกับการคำนวณสูตรอาหารสัตว์ด้วยเครื่องคิดเลข",
    bg: "bg_coffeeshop.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right tremble",
    action: "showBubbleRight"
  },
  {
    speaker: "พี่หมี",
    text: "งั้นกรอกตัวเลขในตาราง Excel นี้เลยครับ พี่เขียนสูตรคำนวณอัตโนมัติไว้ให้เรียบร้อยแล้วล่ะ",
    bg: "bg_coffeeshop.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left bounce",
    rightState: "char-active-right",
    action: "showBubbleLeft"
  },
  {
    speaker: "น้องหนูยา",
    text: "โหพี่หมี! โคตรเจ๋งเลยอ่ะ... ขอบคุณมากเลยนะคะ! 🐭💖",
    bg: "bg_coffeeshop.jpg",
    left: "bear_engineer.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right bounce",
    action: "showBubbleRight"
  },
  {
    speaker: "ระบบ",
    text: "พี่หมีอมยิ้มและยกแก้วกาแฟขึ้นบังใบหน้าที่หูแดงๆ... ความสัมพันธ์ของทั้งสองเริ่มพัฒนาขึ้นทีละวันอย่างเงียบเชียบ",
    bg: "bg_coffeeshop.jpg",
    left: "bear_academy.jpg",
    right: "mouse_academy.jpg",
    center: null,
    leftState: "char-active-left tremble",
    rightState: "char-active-right",
    action: null
  },
  {
    speaker: "บันทึกความทรงจำ",
    text: "ตอนที่ 3: ระบบรันสำเร็จ (ขอเป็นแฟน) 🎪 ในค่ำคืนงานเทศกาลเกษตร...",
    bg: "bg_festival.jpg",
    left: null,
    right: "mouse_farm.jpg",
    center: null,
    leftState: null,
    rightState: "char-active-right",
    action: null
  },
  {
    speaker: "ระบบ",
    text: "หนูยาต้องอยู่เฝ้าซุ้มจับงูและโชว์สัตว์แปลกจนดึกดื่น เหนื่อยล้าจนแทบไม่มีแรงก้าวขาเดิน",
    bg: "bg_festival.jpg",
    left: null,
    right: "mouse_farm.jpg",
    center: null,
    leftState: null,
    rightState: "char-active-right tremble",
    action: null
  },
  {
    speaker: "น้องหนูยา",
    text: "เฮ้อ... เคลียร์ของเสร็จสักที เหนื่อยสุดๆ ไปเลย แต่อยากได้น้ำหวานๆ จังแฮะ",
    bg: "bg_festival.jpg",
    left: null,
    right: "mouse_farm.jpg",
    center: null,
    leftState: null,
    rightState: "char-active-right bounce",
    action: "showBubbleRight"
  },
  {
    speaker: "ระบบ",
    text: "เมื่อเดินออกมาหน้าตึก คณะสัตวศาสตร์ พี่หมียืนแอบอยู่ใต้แสงไฟทางพร้อมถือชานมไข่มุกเมนูโปรดของหนูยาอยู่!",
    bg: "bg_festival.jpg",
    left: "bear_academy.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left bounce",
    rightState: "char-active-right",
    action: "showTerminal"
  },
  {
    speaker: "พี่หมี",
    text: "เหนื่อยหน่อยนะตัวเล็ก... ซื้อชานมไข่มุกร้านโปรดมาให้ด้วยนะ เดินไปรับลมเย็นๆ ริมอ่างแก้วกันเถอะครับ 🐻🥤",
    bg: "bg_festival.jpg",
    left: "bear_academy.jpg",
    right: "mouse_farm.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right bounce",
    action: "showBubbleLeft"
  },
  {
    speaker: "ระบบ",
    text: "ทั้งสองคนเดินทอดน่องมาตามริมอ่างแก้ว มช. ลมพัดโชยมาเอื่อยๆ พาใจดวงโตเต้นรัว",
    bg: "bg_lake.jpg",
    left: "bear_academy.jpg",
    right: "mouse_academy.jpg",
    center: null,
    leftState: "char-active-left",
    rightState: "char-active-right",
    action: null
  },
  {
    speaker: "พี่หมี",
    text: "หนูยา... พี่มีอะไรจะให้ดูหน่อยครับ (หยิบแท็บเล็ตขึ้นมาปัด)",
    bg: "bg_lake.jpg",
    left: "bear_blush.jpg",
    right: "mouse_academy.jpg",
    center: null,
    leftState: "char-active-left tremble",
    rightState: "char-active-right",
    action: "showBubbleLeft"
  },
  {
    speaker: "ระบบ",
    text: "พี่หมียื่นแท็บเล็ตส่วนตัวของเขาให้เธอ หน้าจอฉายพิกเซลแอนิเมชันรูปหมีส่งหัวใจให้หนู แต่ระบบโดนล็อคอยู่ มาช่วยกันต่อจิ๊กซอว์เพื่อกู้คืนรหัสผ่านกัน!",
    bg: "bg_lake.jpg",
    left: null,
    right: null,
    center: null,
    leftState: null,
    rightState: null,
    action: "showPuzzle"
  },
  {
    speaker: "พี่หมี",
    text: "พี่ไม่ได้อยากเจอเด็กเกษตรเฉยๆ หรอก... แต่อยากเจอหนูมาตลอด เป็นแฟนกับพี่นะครับคนดี 🐻💍🐭",
    bg: "bg_lake.jpg",
    left: "bear_blush.jpg",
    right: "mouse_blush.jpg",
    center: null,
    leftState: "char-close-left tremble",
    rightState: "char-close-right bounce",
    action: "showConfess"
  },
  {
    speaker: "ระบบ",
    text: "ยินดีด้วย! หนูยาตอบตกลงเป็นแฟนพี่หมีแล้วเรียบร้อย! โปรเจกต์รักครั้งนี้... Compile ผ่านฉลุยร้อยเปอร์เซ็นต์! 💖✨🎉",
    bg: "bg_lake.jpg",
    left: null,
    right: null,
    center: null,
    leftState: null,
    rightState: null,
    action: "showEnding"
  }
];

// Sound Synthesizer using Web Audio API
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'success') {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'fail') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.setValueAtTime(120, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'pop') {
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'love') {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.3); // G5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    }
  } catch (e) {
    console.warn("Audio Context block or error", e);
  }
};

// Spawn Particle Sparkles
const spawnParticle = (x, y) => {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  heart.innerText = '💖';
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  particleContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 2000);
};

// Background removal function (Canvas technique)
const removeBackgrounds = () => {
  const transparentImages = document.querySelectorAll('img[data-transparent="true"]');
  transparentImages.forEach((img) => {
    if (img.dataset.processed === 'true') return;
    
    const processImage = () => {
      if (img.dataset.processed === 'true') return;
      img.dataset.processed = 'true';
      
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      try {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i+1];
          const b = data[i+2];
          
          // Chroma key out white/light background pixels smoothly
          const min = Math.min(r, g, b);
          if (min > 240) {
            data[i+3] = 0; // Transparent
          } else if (min > 220) {
            const diff = (min - 220) / (240 - 220);
            data[i+3] = Math.round((1 - diff) * 255); // Alpha feathering
          }
        }
        ctx.putImageData(imgData, 0, 0);
        img.src = canvas.toDataURL();
        img.removeAttribute('data-transparent');
      } catch (e) {
        console.warn("Canvas reading blocked by CORS/security", e);
        img.dataset.processed = 'false';
      }
    };

    if (img.complete && img.naturalWidth !== 0) {
      processImage();
    } else {
      img.addEventListener('load', processImage, { once: true });
    }
  });
};

// Typewriter Text Logic
const typeText = (text, callback) => {
  clearInterval(typingTimer);
  typingActive = true;
  currentText = text;
  typingCallback = callback;
  dialogueText.innerHTML = '';
  let i = 0;
  
  typingTimer = setInterval(() => {
    if (i < text.length) {
      dialogueText.innerHTML += text.charAt(i);
      i++;
      if (i % 3 === 0) playSound('pop');
    } else {
      clearInterval(typingTimer);
      typingActive = false;
      if (callback) callback();
    }
  }, 35);
};

const completeTyping = () => {
  clearInterval(typingTimer);
  dialogueText.innerHTML = currentText;
  typingActive = false;
  if (typingCallback) {
    const cb = typingCallback;
    typingCallback = null;
    cb();
  }
};

// Dialogue Box Click trigger
dialogueBox.addEventListener('click', () => {
  if (typingActive) {
    completeTyping();
    return;
  }
  
  // Checks overlay locks
  if (currentStep === 0 && !gateUnlocked) return;
  if (currentStep === 17) return; // Must be closed via btnCloseTerminal
  if (currentStep === 21 && !jigsawUnlocked) return;
  if (currentStep === 22 && !confessUnlocked) return;
  if (currentStep === 23) return; // Finished, click does nothing
  
  if (currentStep < storyScript.length - 1) {
    currentStep++;
    renderStep(currentStep);
  }
});

// Update character sprite position, assets, and animations
const updateCharacter = (charContainer, imageSrc, activeState) => {
  const img = charContainer.querySelector('img');
  if (imageSrc) {
    if (img.getAttribute('data-orig-src') !== imageSrc) {
      img.src = imageSrc;
      img.setAttribute('data-orig-src', imageSrc);
      img.setAttribute('data-transparent', 'true');
      delete img.dataset.processed;
    }
    charContainer.style.display = 'flex';
    charContainer.className = "char-pos";
    if (charContainer.id === 'charLeft') {
      charContainer.classList.add('char-left');
    } else if (charContainer.id === 'charRight') {
      charContainer.classList.add('char-right');
      img.style.transform = "scaleX(-1)"; // Face the center
    } else if (charContainer.id === 'charCenter') {
      charContainer.classList.add('char-center');
    }
    
    if (activeState) {
      activeState.split(' ').forEach(cls => {
        if (cls.trim()) charContainer.classList.add(cls);
      });
    }
  } else {
    img.src = '';
    img.removeAttribute('data-orig-src');
    charContainer.style.display = 'none';
  }
};

// Render step sequence
const renderStep = (idx) => {
  const node = storyScript[idx];
  
  // Reset overlay indicators
  gateOverlay.classList.remove('active-overlay', 'active');
  terminalOverlay.classList.remove('active-overlay', 'active');
  puzzleOverlay.classList.remove('active-overlay', 'active');
  confessOverlay.classList.remove('active-overlay', 'active');
  endingOverlay.classList.remove('active-overlay', 'active');

  // 1. Sets viewport background
  gameBg.style.backgroundImage = "url(" + node.bg + ")";
  
  // 2. Updates progress indicators at bottom
  sceneIndicator.innerText = `ฉากที่ ${idx + 1} / ${storyScript.length}`;
  progressFill.style.width = `${((idx + 1) / storyScript.length) * 100}%`;
  
  // 3. Dialogue box text typewriter
  dialogueName.innerText = node.speaker;
  typeText(node.text);
  
  // 4. Positions character overlays
  updateCharacter(charLeft, node.left, node.leftState);
  updateCharacter(charRight, node.right, node.rightState);
  updateCharacter(charCenter, node.center, null);
  
  // 5. Pop bubbles logic
  if (node.action === "showBubbleLeft") {
    popBubbleLeft.innerText = node.text;
    popBubbleLeft.classList.add('show-bubble');
    popBubbleRight.classList.remove('show-bubble');
  } else if (node.action === "showBubbleRight") {
    popBubbleRight.innerText = node.text;
    popBubbleRight.classList.add('show-bubble');
    popBubbleLeft.classList.remove('show-bubble');
  } else {
    popBubbleLeft.classList.remove('show-bubble');
    popBubbleRight.classList.remove('show-bubble');
  }
  
  // 6. Overlay triggers and animations
  if (idx === 0) {
    gateOverlay.classList.add('active-overlay', 'active');
  } else if (idx === 8) {
    // CORS lockEyes
    gameBg.style.transform = "scale(1.15)";
    pinkPulse.classList.add('active');
    pinkPulse.style.opacity = "1";
    playSound('love');
    heartBurst.style.transform = "translate(-50%, -50%) scale(1)";
    
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const rx = 100 + Math.random() * 200;
        const ry = 150 + Math.random() * 250;
        spawnParticle(rx, ry);
      }, i * 150);
    }
    
    setTimeout(() => {
      pinkPulse.classList.remove('active');
      pinkPulse.style.opacity = "0";
      heartBurst.style.transform = "translate(-50%, -50%) scale(0)";
      gameBg.style.transform = "scale(1)";
    }, 2500);
  } else if (idx === 17) {
    gameViewport.classList.add('screen-shake');
    playSound('fail');
    terminalOverlay.classList.add('active-overlay', 'active');
  } else if (idx === 21) {
    puzzleOverlay.classList.add('active-overlay', 'active');
    if (!jigsawUnlocked) {
      shuffleTiles();
    }
    renderPuzzle();
  } else if (idx === 22) {
    confessOverlay.classList.add('active-overlay', 'active');
  } else if (idx === 23) {
    endingOverlay.classList.add('active-overlay', 'active');
    if (window.confetti) {
      const duration = 4 * 1000;
      const end = Date.now() + duration;
      (function frame() {
        window.confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
        window.confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });
        if (Date.now() < end) requestAnimationFrame(frame);
      }());
    }
  } else {
    // Reset defaults
    gameBg.style.transform = "scale(1)";
    pinkPulse.classList.remove('active');
    pinkPulse.style.opacity = "0";
  }

  // Trigger background removal for new sprites
  removeBackgrounds();
};

// Question Gate validation
const checkGateAnswer = () => {
  const answer = loveAnswer.value.trim().toLowerCase();
  const correctAnswers = ['พี่หมี', 'อามาน', 'aman', 'p bear', 'p\'bear', 'พี่หมี อามาน', 'หมีดำ'];
  
  if (correctAnswers.includes(answer)) {
    gateUnlocked = true;
    playSound('success');
    gateStatusMsg.innerText = '🎉 ถูกต้องแล้วค้าบ! กำลังโหลดสตอรี่บอร์ดเกม...';
    gateStatusMsg.style.color = '#2d6a4f';
    
    setTimeout(() => {
      gateOverlay.classList.remove('active-overlay', 'active');
      currentStep = 1;
      renderStep(currentStep);
    }, 1200);
  } else {
    playSound('fail');
    gateStatusMsg.innerText = '❌ อ๊ะ... ยังไม่ใช่นะครับ ลองตอบอีกทีนะ';
    gateStatusMsg.style.color = '#e5383b';
  }
};

btnSubmitAnswer.addEventListener('click', checkGateAnswer);
loveAnswer.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkGateAnswer();
});

const hints = [
  "ใบ้ 🐻: เป็นหมีดำตัวกลมๆ น่ารักนิสัยดี...",
  "ใบ้เพิ่มเติม 💡: ชื่อจริงขึ้นต้นด้วย อ. อ่าง (ภาษาอังกฤษขึ้นต้นด้วยตัว A)...",
  "เฉลยอ้อมๆ 🤫: คำตอบคือ 'พี่หมี' หรือ 'อามาน' นั่นเองครับ!"
];

btnHint.addEventListener('click', () => {
  playSound('pop');
  hintBox.innerText = hints[hintLevel];
  hintLevel = (hintLevel + 1) % hints.length;
});

btnCloseTerminal.addEventListener('click', () => {
  gameViewport.classList.remove('screen-shake');
  playSound('pop');
  terminalOverlay.classList.remove('active-overlay', 'active');
  currentStep = 18;
  renderStep(currentStep);
});

// Jigsaw puzzle board logic
const shuffleTiles = () => {
  let shuffled = [...jigsawLayout];
  do {
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  } while (isSolved(shuffled));
  jigsawShuffled = shuffled;
};

const isSolved = (arr) => arr.every((val, idx) => val === jigsawLayout[idx]);

const renderPuzzle = () => {
  puzzleBoard.innerHTML = '';
  jigsawShuffled.forEach((originalIdx, currentIdx) => {
    const tile = document.createElement('div');
    tile.classList.add('puzzle-tile');
    
    const r = Math.floor(originalIdx / 3);
    const c = originalIdx % 3;
    tile.style.backgroundPosition = `${c * 50}% ${r * 50}%`;
    
    if (selectedTileIndex === currentIdx) {
      tile.classList.add('selected');
    }
    
    tile.addEventListener('click', () => {
      if (jigsawUnlocked) return;
      
      if (selectedTileIndex === null) {
        selectedTileIndex = currentIdx;
        playSound('pop');
        renderPuzzle();
      } else if (selectedTileIndex === currentIdx) {
        selectedTileIndex = null;
        playSound('pop');
        renderPuzzle();
      } else {
        const prevIdx = selectedTileIndex;
        const temp = jigsawShuffled[prevIdx];
        jigsawShuffled[prevIdx] = jigsawShuffled[currentIdx];
        jigsawShuffled[currentIdx] = temp;
        selectedTileIndex = null;
        playSound('pop');
        
        if (isSolved(jigsawShuffled)) {
          jigsawUnlocked = true;
          playSound('success');
          if (window.confetti) {
            window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          }
          setTimeout(() => {
            puzzleOverlay.classList.remove('active-overlay', 'active');
            currentStep = 22;
            renderStep(currentStep);
          }, 1200);
        }
        renderPuzzle();
      }
    });
    puzzleBoard.appendChild(tile);
  });
};

let isPreviewing = false;
btnPreviewJigsaw.addEventListener('click', () => {
  playSound('pop');
  isPreviewing = !isPreviewing;
  if (isPreviewing) {
    puzzleBoard.classList.add('preview-guide');
    puzzleBoard.style.backgroundImage = "url('jigsaw_puzzle_image.jpg')";
    puzzleBoard.style.backgroundSize = "234px 234px";
    btnPreviewJigsaw.innerText = 'ซ่อนภาพจริง';
  } else {
    puzzleBoard.classList.remove('preview-guide');
    puzzleBoard.style.backgroundImage = 'none';
    btnPreviewJigsaw.innerText = 'ดูภาพจริง';
  }
});

btnSolveJigsaw.addEventListener('click', () => {
  if (jigsawUnlocked) return;
  jigsawShuffled = [...jigsawLayout];
  selectedTileIndex = null;
  jigsawUnlocked = true;
  playSound('success');
  if (window.confetti) {
    window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
  }
  renderPuzzle();
  setTimeout(() => {
    puzzleOverlay.classList.remove('active-overlay', 'active');
    currentStep = 22;
    renderStep(currentStep);
  }, 1200);
});

// Email notification helper using FormSubmit API
const sendEmailNotification = () => {
  fetch("https://formsubmit.co/ajax/aman.aleekae@gmail.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      _subject: "💖 ข่าวดี! น้องหนูยาตกลงเป็นแฟนกับพี่หมีแล้วนะ 🐻💍🐭",
      message: "ข่าวดีที่สุด!\n\nน้องหนูยาได้คลิกปุ่ม [ YES ] ตอบตกลงเป็นแฟนกับพี่หมีเรียบร้อยแล้วในหน้าเว็บ 'Debug หัวใจ ยัยสัตวศาสตร์' 🎉\n\nสถานะระบบ: Compile ผ่านฉลุย 100% ไม่มี Error! ขอให้ความรักเบ่งบานชั่วนิรันดร์นะค้าบ! ❤️"
    })
  })
  .then(res => res.json())
  .then(data => console.log("Email notification sent successfully:", data))
  .catch(err => console.error("Failed to send email notification:", err));
};

// Confession buttons binding
btnConfessYes.addEventListener('click', () => {
  confessUnlocked = true;
  playSound('success');
  
  // Send email notification upon YES click
  sendEmailNotification();
  
  if (window.confetti) {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      window.confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
      window.confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  }
  
  confessStatusMsg.innerText = '💖 กรี๊ดดด! ตกลงเป็นแฟนกับพี่หมีแล้วน้าาา...';
  confessStatusMsg.style.color = '#2d6a4f';
  
  setTimeout(() => {
    confessOverlay.classList.remove('active-overlay', 'active');
    currentStep = 23;
    renderStep(currentStep);
  }, 1500);
});

btnConfessNo.addEventListener('click', () => {
  playSound('fail');
  confessStatusMsg.innerText = "😢 งื้อออ... พี่หมีเสียใจนะ ลองคิดอีกทีน้าาา (กดปุ่ม YES เถอะนะ)";
  confessStatusMsg.style.color = '#e5383b';
});

// Replay button restart
btnRestart.addEventListener('click', () => {
  playSound('pop');
  gateUnlocked = false;
  jigsawUnlocked = false;
  confessUnlocked = false;
  currentStep = 0;
  hintLevel = 0;
  selectedTileIndex = null;
  
  loveAnswer.value = '';
  gateStatusMsg.innerText = '';
  confessStatusMsg.innerText = '';
  hintBox.innerText = '';
  
  gateOverlay.classList.remove('active-overlay', 'active');
  puzzleOverlay.classList.remove('active-overlay', 'active');
  terminalOverlay.classList.remove('active-overlay', 'active');
  confessOverlay.classList.remove('active-overlay', 'active');
  endingOverlay.classList.remove('active-overlay', 'active');
  
  shuffleTiles();
  renderPuzzle();
  renderStep(0);
});

// Initialize on page load
shuffleTiles();
renderStep(0);
