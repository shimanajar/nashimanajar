(function () {
  var EMAIL = 'nashimanajar.nn@gmail.com';

  var QA = [
    {
      keys: ['where', 'from', 'come from', 'hometown', 'origin', 'based', 'location', 'live', 'stay', 'city', 'state', 'country', 'malaysia', 'sabah', 'sarawak', 'penang', 'johor', 'kl', 'kuala lumpur', 'tinggal', 'mana', 'duduk', 'asal', 'negeri'],
      answer: "I'm based in Malaysia. My academic journey took me through Politeknik Kota Kinabalu (Diploma in Mechanical Engineering) and now UTM Kuala Lumpur for my part-time Bachelor's.",
      chips: ['Education', 'Work', 'Contact']
    },
    {
      keys: ['who', 'about', 'yourself', 'background', 'introduce', 'tell me about you', 'describe yourself', 'profile', 'bio', 'summary', 'who is', 'who are you', 'your name', 'name', 'siapa', 'perkenalkan'],
      answer: "I'm Nashimah Najar — a Manufacturing Systems & Data Analytics professional with hands-on experience in semiconductor manufacturing, process control, and data integration. I combine production knowledge with software development and analytics.",
      chips: ['Experience', 'Skills', 'Projects']
    },
    {
      keys: ['work', 'job', 'experience', 'career', 'company', 'current', 'currently', 'employed', 'employment', 'role', 'position', 'title', 'technician', 'qc', 'quality control', 'shin etsu', 'handotai', 'kerja', 'keje', 'jawatan'],
      answer: "I'm currently a QC Technician at Shin Etsu Handotai (M) Sdn. Bhd. (Oct 2022–present), working on manufacturing data integration, online process control, SPC, and internal audits (ISO 9001, IATF 16949, ISO 14001, ISO 45001).",
      chips: ['Education', 'Skills', 'Projects']
    },
    {
      keys: ['previous', 'past', 'before', 'history', 'worked', 'drafter', 'autocad', 'data entry', 'fcc', 'sodec', 'former', 'previous job', 'old job'],
      answer: "Before Shin Etsu, I worked as an AutoCAD Drafter at FCC Engineering (technical drawings, transportation plans, quality checks) and as a Data Entry at Sodec Datacapture (database records, accuracy verification).",
      chips: ['Work', 'Education', 'Skills']
    },
    {
      keys: ['education', 'study', 'degree', 'diploma', 'university', 'school', 'college', 'academic', 'qualification', 'bachelor', 'utm', 'politeknik', 'polytechnic', 'cgpa', 'graduate', 'graduated', 'belajar', 'universiti'],
      answer: "I hold a Diploma in Mechanical Engineering from Politeknik Kota Kinabalu (CGPA 3.67, Dean's Award). I'm currently pursuing a part-time Bachelor of Mechanical Engineering at UTM Kuala Lumpur (expected 2030).",
      chips: ['Work', 'Achievements', 'Skills']
    },
    {
      keys: ['skill', 'tech', 'stack', 'know', 'good at', 'expertise', 'ability', 'abilities', 'competency', 'competencies', 'tool', 'tools', 'software', 'programming', 'coding', 'language', 'kemahiran', 'boleh'],
      answer: "My core skills: Manufacturing Data Integration, SPC, Power BI & DAX, Power Query, Excel, PHP, MySQL/MariaDB, JavaScript, HTML/CSS, REST APIs, and quality systems (QMS, ISO 9001, IATF 16949).",
      chips: ['Projects', 'Experience', 'Certifications']
    },
    {
      keys: ['project', 'demo', 'build', 'built', 'portfolio work', 'work sample', 'showcase', 'app', 'application', 'system', 'wafer', 'chip', 'breakage', 'mapping', 'projek'],
      answer: "Selected projects include a Wafer Chip Mapping system (interactive dual-sided wafer maps with logging and stats) and a Wafer Breakage demo. Check the Projects tab for live demos.",
      chips: ['Open Projects', 'Wafer Breakage']
    },
    {
      keys: ['cert', 'certification', 'certified', 'training', 'course', 'qualified', 'license', 'licence', 'badge', 'power bi', 'iatf', 'iso', 'cleanroom', 'ttt', 'train the trainer', 'sijil', 'kursus'],
      answer: "Certifications include Power BI (Mar 2025), IATF 16949 Internal Auditor (Feb 2025), Cleanroom in Manufacturing (Oct 2024), Auditing Core Tools (Sep 2024), IATF 16949 Understanding (Jul 2024), and Train the Trainer (Jul 2023).",
      chips: ['Skills', 'Education', 'Contact']
    },
    {
      keys: ['achievement', 'award', 'honor', 'honour', 'winner', 'dean', 'prize', 'medal', 'recognition', 'volunteer', 'asean', 'scientex', 'iot', 'smart farming', 'anugerah', 'pencapaian'],
      answer: "Key highlights: Dean's & Excellent Student's Award (Politeknik Kota Kinabalu), ASEAN Volunteer Mission — Malaysia Delegation (YSS, 2019), and SCIENTEX 1st Runner Up — Smart Farming with IoT (2019).",
      chips: ['Education', 'Projects']
    },
    {
      keys: ['contact', 'email', 'e-mail', 'reach', 'hire', 'hiring', 'connect', 'message', 'whatsapp', 'phone', 'call', 'number', 'linkedin', 'github', 'resume', 'cv', 'hubungi', 'nombor'],
      answer: "You can email me at nashimanajar.nn@gmail.com. I'm open to Manufacturing Systems and Data Analytics roles and collaborations.",
      chips: ['Projects', 'Experience']
    },
    {
      keys: ['hobby', 'like', 'fun', 'game', 'play', 'interest', 'free time', 'hobbies', 'pastime', 'puzzle', 'music', 'song', 'playlist', 'photo', 'carousel', 'minat', 'suka'],
      answer: "Outside engineering I enjoy puzzles, brain games, and a little playground on this site — try the Number Sequence game in the Things I Like tab. I also have a music playlist and photo carousel in Things About Me.",
      chips: ['Open Things I Like', 'About me']
    },
    {
      keys: ['ml', 'machine learning', 'ai', 'artificial intelligence', 'data science', 'analytics', 'data', 'spc', 'power bi', 'dax'],
      answer: "I'm deeply drawn to machine learning and how it's reshaping mechanical engineering — from predictive maintenance and smart manufacturing to intelligent process control and data-driven design. My analytics work covers SPC, Power BI, DAX, and Power Query.",
      chips: ['Skills', 'Projects', 'Experience']
    },
    {
      keys: ['available', 'availability', 'open to', 'looking for', 'opportunity', 'opportunities', 'job opening', 'vacancy', 'recruiting', 'recruitment', 'kena', 'boleh kerja'],
      answer: "I'm open to Manufacturing Systems and Data Analytics roles. Feel free to email me at nashimanajar.nn@gmail.com to discuss opportunities.",
      chips: ['Contact', 'Experience', 'Projects']
    },
    {
      keys: ['language', 'speak', 'english', 'malay', 'mandarin', 'chinese', 'tamil', 'bilingual'],
      answer: "I communicate professionally in English and Malay. For specific language requirements, feel free to email me at nashimanajar.nn@gmail.com.",
      chips: ['Contact', 'About me']
    },
    {
      keys: ['salary', 'pay', 'rate', 'expected salary', 'compensation', 'benefit'],
      answer: "I'd prefer to discuss compensation directly. Please email me at nashimanajar.nn@gmail.com and I'll be happy to share.",
      chips: ['Contact']
    },
    {
      keys: ['age', 'old', 'birthday', 'born', 'birth', 'umur'],
      answer: "I'd rather keep personal details private here. For anything specific, feel free to email me at nashimanajar.nn@gmail.com.",
      chips: ['Contact', 'About me']
    },
    {
      keys: ['thanks', 'thank', 'thank you', 'bye', 'goodbye', 'see you', 'ok', 'okay', 'great', 'nice', 'terima kasih'],
      answer: "You're welcome! 😊 Feel free to explore the tabs or email me anytime at nashimanajar.nn@gmail.com.",
      chips: ['Projects', 'Contact']
    }
  ];

  var FALLBACK = {
    answer: "I'm not sure I caught that — I only know what's on this portfolio. You can ask about my background, work, education, skills, projects, or certifications. If it's something else, feel free to email me directly at nashimanajar.nn@gmail.com.",
    chips: ['Background', 'Work', 'Education', 'Skills', 'Projects', 'Contact'],
    email: true
  };

  var CHIP_ACTIONS = {
    'Open Projects': function () { if (window.showTab) showTab('projects'); nnqToggle(); },
    'Open Things I Like': function () { if (window.showTab) showTab('play'); nnqToggle(); },
    'Open Things About Me': function () { if (window.showTab) showTab('me'); nnqToggle(); },
    'About me': function () { if (window.showTab) showTab('me'); nnqToggle(); },
    'Wafer Breakage': function () { window.open('demos/wafer-breakage/', '_blank'); },
    'Education': function () { if (window.showTab) showTab('education'); nnqToggle(); },
    'Work': function () { if (window.showTab) showTab('career'); nnqToggle(); },
    'Experience': function () { if (window.showTab) showTab('career'); nnqToggle(); },
    'Skills': function () { if (window.showTab) showTab('skills'); nnqToggle(); },
    'Projects': function () { if (window.showTab) showTab('projects'); nnqToggle(); },
    'Certifications': function () { if (window.showTab) showTab('certs'); nnqToggle(); },
    'Achievements': function () { if (window.showTab) showTab('education'); nnqToggle(); },
    'Contact': function () { if (window.showTab) showTab('certs'); nnqToggle(); }
  };

  var body, input;

  function addMsg(text, who) {
    var d = document.createElement('div');
    d.className = 'nnq-msg ' + who;
    d.textContent = text;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  function addEmailLink() {
    var wrap = document.createElement('div');
    wrap.className = 'nnq-chips';
    var a = document.createElement('a');
    a.href = 'mailto:' + EMAIL;
    a.textContent = '✉ Email Nashimah';
    a.style.cssText = 'background: var(--accent); color:#fff; border:1px solid var(--accent); font-size:.72rem; font-weight:700; padding:.3rem .7rem; border-radius:999px; text-decoration:none; font-family:inherit;';
    wrap.appendChild(a);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  function addChips(list, withEmail) {
    var wrap = document.createElement('div');
    wrap.className = 'nnq-chips';
    list.forEach(function (label) {
      var b = document.createElement('button');
      b.textContent = label;
      b.onclick = function () {
        if (CHIP_ACTIONS[label]) return CHIP_ACTIONS[label]();
        input.value = label;
        nnqSend();
      };
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
    if (withEmail) addEmailLink();
    body.scrollTop = body.scrollHeight;
  }

  function match(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < QA.length; i++) {
      for (var j = 0; j < QA[i].keys.length; j++) {
        if (t.indexOf(QA[i].keys[j]) > -1) return QA[i];
      }
    }
    return FALLBACK;
  }

  window.nnqToggle = function () {
    var p = document.getElementById('nnQaPanel');
    p.classList.toggle('open');
    if (p.classList.contains('open')) {
      if (!body.children.length) {
        addMsg("Hi! 👋 I'm Nashimah's simple Q&A bot. Ask me where I'm from, my background, work, education, or skills.", 'bot');
        addChips(['Background', 'Work', 'Education', 'Skills', 'Projects', 'Contact']);
      }
      input.focus();
    }
  };

  window.nnqSend = function () {
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'user');

    setTimeout(function () {
      var r = match(text);
      addMsg(r.answer, 'bot');
      if (r.chips) addChips(r.chips, r.email);
    }, 350);
  };

  document.addEventListener('DOMContentLoaded', function () {
    body = document.getElementById('nnqBody');
    input = document.getElementById('nnqInput');
  });
})();
