
let volume = 0.7;
let isMuted = false;
let audioContext;


function initAudio() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
}


function playDog() {
  initAudio();
  if (isMuted) return;
  
  const now = audioContext.currentTime;
  
  
  for (let i = 0; i < 2; i++) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.type = 'sawtooth';
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    
    const startTime = now + (i * 0.15);
    osc.frequency.setValueAtTime(200, startTime);
    osc.frequency.exponentialRampToValueAtTime(100, startTime + 0.1);
    
    gain.gain.setValueAtTime(volume * 0.3, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);
    
    osc.start(startTime);
    osc.stop(startTime + 0.1);
  }
}


function playClap() {
  initAudio();
  if (isMuted) return;
  
  const bufferSize = audioContext.sampleRate * 0.1;
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
  }
  
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  
  source.buffer = buffer;
  filter.type = 'highpass';
  filter.frequency.value = 1000;
  
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  
  gain.gain.value = volume * 0.5;
  source.start();
}


function playPop() {
  initAudio();
  if (isMuted) return;
  
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  
  osc.type = 'sine';
  const now = audioContext.currentTime;
  
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
  
  gain.gain.setValueAtTime(volume * 0.4, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
  
  osc.start(now);
  osc.stop(now + 0.2);
}


function playLaugh() {
  initAudio();
  if (isMuted) return;
  
  const now = audioContext.currentTime;
  const laughs = [0, 0.2, 0.4]; 
  
  laughs.forEach(offset => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.type = 'sawtooth';
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 5;
    
    const startTime = now + offset;
    osc.frequency.setValueAtTime(400, startTime);
    osc.frequency.setValueAtTime(500, startTime + 0.05);
    osc.frequency.setValueAtTime(400, startTime + 0.1);
    
    gain.gain.setValueAtTime(volume * 0.3, startTime);
    gain.gain.setValueAtTime(volume * 0.3, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);
    
    osc.start(startTime);
    osc.stop(startTime + 0.15);
  });
}


function playHorn() {
  initAudio();
  if (isMuted) return;
  
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  
  osc.type = 'square';
  osc.frequency.value = 440;
  
  const now = audioContext.currentTime;
  gain.gain.setValueAtTime(volume * 0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
  
  osc.start(now);
  osc.stop(now + 0.5);
}


function playDing() {
  initAudio();
  if (isMuted) return;
  
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  
  osc.type = 'sine';
  osc.frequency.value = 800;
  
  const now = audioContext.currentTime;
  gain.gain.setValueAtTime(volume * 0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 1);
  
  osc.start(now);
  osc.stop(now + 1);
}

// Sound mapping
const soundFunctions = {
  dog: playDog,
  clap: playClap,
  pop: playPop,
  laugh: playLaugh,
  horn: playHorn,
  ding: playDing
};

// Add click handlers to sound buttons
document.querySelectorAll('.sound-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const soundType = this.dataset.sound;
    soundFunctions[soundType]();
    
    // Visual feedback
    this.classList.add('playing');
    setTimeout(() => this.classList.remove('playing'), 300);
  });
});

// Volume control
const volumeSlider = document.getElementById('volume');
const volumeValue = document.querySelector('.volume-value');

volumeSlider.addEventListener('input', function() {
  volume = this.value / 100;
  volumeValue.textContent = this.value + '%';
  
  if (isMuted && this.value > 0) {
    isMuted = false;
    document.getElementById('muteBtn').classList.remove('muted');
    document.getElementById('muteBtn').textContent = '🔇 Mute';
  }
});

// Mute button
const muteBtn = document.getElementById('muteBtn');
muteBtn.addEventListener('click', function() {
  isMuted = !isMuted;
  
  if (isMuted) {
    this.classList.add('muted');
    this.textContent = '🔊 Unmute';
  } else {
    this.classList.remove('muted');
    this.textContent = '🔇 Mute';
  }
});