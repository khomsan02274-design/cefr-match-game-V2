// 1. คลังคำศัพท์
const data = [
  { word: "exploit", meaning: "use unfairly" },
  { word: "susceptible", meaning: "vulnerable" },
  { word: "temporal", meaning: "time-related" },
  { word: "discounting", meaning: "reducing the value" },
  { word: "triggering", meaning: "causing" },
  { word: "manifest", meaning: "appear" },
  { word: "designated", meaning: "selected" },
  { word: "prominent", meaning: "noticeable" },
  { word: "deviates", meaning: "differs" },
  { word: "unprecedented", meaning: "never seen before" },
  { word: "exploit", meaning: "utilize" },
  { word: "validated", meaning: "confirmed" },
  { word: "displacement", meaning: "relocation" },
  { word: "unauthorized", meaning: "illegal" },
  { word: "adjusting", meaning: "changing" },
  { word: "wielded", meaning: "control" },
  { word: "stringent", meaning: "strict" },
  { word: "inert", meaning: "inactive" },
  { word: "robust", meaning: "strength" },
  { word: "distinctive", meaning: "unique" },
  { word: "symbolic", meaning: "meaningful" },
  { word: "approach", meaning: "method" },
  { word: "rote", meaning: "mechanical" },
  { word: "intrinsic", meaning: "natural" },
  { word: "neurological", meaning: "related to the nervous system" },
  { word: "crave", meaning: "strongly desire" },
  { word: "compulsive", meaning: "uncontrollable" },
  { word: "conclusive", meaning: "final" },
  { word: "expedition", meaning: "journey" },
  { word: "artifacts", meaning: "tools or objects made by humans" },
  { word: "traumatic", meaning: "painful" },
  { word: "fatal", meaning: "temporary" },
  { word: "retain", meaning: "keep" },
  { word: "pose", meaning: "create" },
  { word: "aloof", meaning: "distant" },
  { word: "veneration", meaning: "respect" },
  { word: "feasible", meaning: "possible" },
  { word: "dramatically", meaning: "significantly" },
  { word: "aggregate", meaning: "collect" },
  { word: "unauthorized", meaning: "not allowed" },
  { word: "collateral", meaning: "guarantee" },
  { word: "mitigate", meaning: "reduce" },
  { word: "entrenching", meaning: "reinforcing" },
  { word: "comprehensive", meaning: "complete" },
  { word: "fragmented", meaning: "divided" },
  { word: "inception", meaning: "beginning" },
  { word: "confer", meaning: "provide" },
  { word: "excluded", meaning: "prevented" },
  { word: "paralinguistic", meaning: "emotional-supporting" },
  { word: "ambiguity", meaning: "confusion" },
  { word: "refined", meaning: "improved" },
  { word: "suppressing", meaning: "inhibiting" },
  { word: "proficiently", meaning: "skillfully" },
  { word: "gig economy", meaning: "short-term and freelance work system" },
  { word: "autonomy", meaning: "independence" },
  { word: "debris", meaning: "waste" },
  { word: "marine", meaning: "ocean-related" },
  { word: "empirical", meaning: "harnessed" },
  { word: "harnessed", meaning: "controlled and used" },
  { word: "established", meaning: "created and accepted" },
  { word: "fortuitous", meaning: "accidental" },
  { word: "administer", meaning: "give" },
  { word: "constraint", meaning: "limitation" },
  { word: "cohorts", meaning: "groups" },
  { word: "reorganize", meaning: "rearrange" },
  { word: "sustained", meaning: "continuous" },
  { word: "adhere to", meaning: "stick to" },
  { word: "footprint", meaning: "record" },
  { word: "misleading", meaning: "false" },
  { word: "perpetual", meaning: "constant" },
  { word: "harbour", meaning: "host" },
  { word: "proliferation", meaning: "spread" },
  { word: "catalyzed", meaning: "accelerate" },
  { word: "ideological", meaning: "political" },
  { word: "synchronous", meaning: "real-time" },
  { word: "suasion", meaning: "persuasion" },
  { word: "tactile", meaning: "touch" },
  { word: "cumbersome", meaning: "awkward" },
  { word: "motivated", meaning: "encouraged" },
  { word: "precise", meaning: "accurate" },
  { word: "instabilities", meaning: "uncertainty" },
  { word: "pseudonymous", meaning: "using a fake name" },
  { word: "devastating", meaning: "destructive" },
  { word: "implement", meaning: "use/apply" },
  { word: "ubiquitous", meaning: "present anywhere" },
  { word: "entwined", meaning: "connected" },
  { word: "belies", meaning: "contradict" },
  { word: "liberate", meaning: "freeing" },
  { word: "foreground", meaning: "emphasize" },
  { word: "class action", meaning: "continue" },
  { word: "proficiency", meaning: "skillfully" },
  { word: "access", meaning: "use" },
  { word: "advent", meaning: "arrival" },
  { word: "abundance", meaning: "plenty/many" },
  { word: "acclaim", meaning: "approval/praise" },
  { word: "flag", meaning: "mark" },
  { word: "scarce", meaning: "limited" },
  { word: "militant", meaning: "confrontation" },
  { word: "old territory", meaning: "familiar" },
  { word: "heritable", meaning: "inherited" },
  { word: "instinctive", meaning: "natural" },
  { word: "burdensome", meaning: "difficult" },
  { word: "phenomena", meaning: "occurrence" },
  { word: "extraction", meaning: "removal" },
  { word: "potent", meaning: "powerful" },
  { word: "catharsis", meaning: "emotional clearing" },
  { word: "realism", meaning: "truthful representation of life" },
  { word: "subglacial", meaning: "lubricate" },
  { word: "traditional", meaning: "custom" },
  { word: "draw a crowd", meaning: "attract an audience" },
  { word: "invariably", meaning: "always" },
  { word: "subsidence", meaning: "sinking" },
  { word: "crucial", meaning: "essential" },
  { word: "chronic", meaning: "long-lasting" },
  { word: "intermediaries", meaning: "middlemen" },
  { word: "insatiable", meaning: "unending/impossible to satisfy" },
  { word: "evolve", meaning: "develop" },
  { word: "tips", meaning: "เคล็ดลับ\" หรือ \"ข้อแนะนำ" },
  { word: "inaugurate", meaning: "opened" },
  { word: "breakthrough", meaning: "ความก้าวหน้า" },
  { word: "curated", meaning: "คัดสรรอย่างพิถีพิถัน" },
  { word: "scapegoating", meaning: "แพะรับบาป" },
  { word: "precipitate", meaning: "cause" },
  { word: "fortuitously", meaning: "by accident" },
  { word: "efflux", meaning: "flux" },
  { word: "secured", meaning: "ปลอดภัย" },
  { word: "aversivaness", meaning: "ความเกลียดชัง" },
  { word: "leverage", meaning: "ต่อยอดทางธุรกิจ" },
  { word: "contentiousS", meaning: "ที่เป็นประเด็นขัดแย้ง" },
  { word: "propensity", meaning: "tendency" },
  { word: "likelihood", meaning: "jobs" },
  { word: "compelling", meaning: "น่าสนใจ" },
  { word: "pare", meaning: "ปอก,ตัด" },
  { word: "meti", meaning: "pares" },
  { word: "formidable", meaning: "น่าเกรงขาม" },
  { word: "invariable", meaning: "ไม่ปรับปรุง" },
  { word: "fascinating", meaning: "intriguing" },
  { word: "effective", meaning: "efficient" },
  { word: "relatable", meaning: "understandable" },
  { word: "busy", meaning: "rush/Fast-paced" },
  { word: "technique", meaning: "strategy" },
  { word: "challenge", meaning: "difficulty" },
  { word: "patrons", meaning: "visitors/Customers" },
  { word: "trend", meaning: "fashion/Tendency" },
  { word: "innovation", meaning: "creation" },
  { word: "apex", meaning: "top" },
  { word: "immense", meaning: "huge" },
  { word: "push", meaning: "move" },
  { word: "instantly", meaning: "immediately" },
  { word: "defunct", meaning: "non-functioning" },
  { word: "icon", meaning: "symbol" },
  { word: "drew a crowd", meaning: "attraction" },
  { word: "declassify", meaning: "public release" },
  { word: "cryptology", meaning: "code and password" },
  { word: "perturbation", meaning: "competitive" },
  { word: "slogan", meaning: "catchphrase/Exposure" },
  { word: "debate", meaning: "argument" },
  { word: "disciplined", meaning: "well-organized" },
  { word: "carry over", meaning: "transferred" },
  { word: "ongoing", meaning: "continue" },
  { word: "fortification", meaning: "ป้องกัน" },
  { word: "financially reliable", meaning: "trustworthy/low-risk borrower" },
  { word: "emotional release", meaning: "emotional cleansing" },
  { word: "real-time", meaning: "simultaneouUS" },
  { word: "captivate", meaning: "entertain" },
  { word: "carried over", meaning: "ransferred" },
  { word: "proliferate", meaning: "rapid speed" },
  { word: "fight climate change", meaning: "take action to reduce global warming" },
  { word: "accessible", meaning: "easy to reach" },
  { word: "emerge", meaning: "appear" },
  { word: "single frame", meaning: "one picture" },
  { word: "method", meaning: "technique" },
  { word: "ambitious", meaning: "challenging" },
  { word: "sustainable", meaning: "environmentally friendly" },
  { word: "far-reaching", meaning: "widespread" },
  { word: "competition", meaning: "challenge" },
  { word: "evolution", meaning: "development" },
  { word: "inspire", meaning: "motivate/encourage/ stimulate" },
  { word: "expose", meaning: "reveal" },
  { word: "recover", meaning: "repair" },
  { word: "invasion", meaning: "conquer" },
  { word: "influence", meaning: "impact" },
  { word: "endorse", meaning: "support" },
  { word: "evoke", meaning: "invoke/provoke" },
  { word: "fractionate", meaning: "division" },
  { word: "ensure", meaning: "make certain" },
  { word: "reproduce", meaning: "multiply" },
  { word: "convenience", meaning: "comfort" },
  { word: "smooth", meaning: "comfortable" },
  { word: "retrofitted", meaning: "post-installed" },
  { word: "fortified", meaning: "strengthened/reinforced" },
  { word: "sophisticate", meaning: "complicate" },
  { word: "infinitesimal", meaning: "small" },
  { word: "obstacle", meaning: "challenge" },
  { word: "outcomes", meaning: "results" },
  { word: "shelter", meaning: "protection" },
  { word: "addition", meaning: "increase" },
  { word: "livelihoods", meaning: "jobs" },
  { word: "exploiting", meaning: "take advantage of" },
  { word: "conform to", meaning: "match" },
  { word: "unlit", meaning: "dark" },
  { word: "illumination", meaning: "lighting" }
];

// 2. ตัวแปรอ้างอิง Element และคะแนน
const left = document.getElementById("left");
const right = document.getElementById("right");

let first = null;
let matchedCount = 0;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// 3. ฟังก์ชันเริ่มเกม / โหลดคำศัพท์
function loadGame() {
    left.innerHTML = "";
    right.innerHTML = "";
    first = null;
    matchedCount = 0;

    // 📌 ฝั่งซ้าย: ใช้ลำดับเดิมตามอาเรย์ data ทุกครั้ง
    const words = data.map((item, index) => ({
        ...item,
        uniqueId: `${item.word}-${index}`
    }));

    // 📌 ฝั่งขวา: เรียงคำแปลตามลำดับตัวอักษร A-Z
    const meanings = [...words].sort((a, b) =>
        a.meaning.localeCompare(b.meaning, "en", { sensitivity: "base" })
    );

    // อัปเดตตัวเลขบนป้ายคะแนน
    if (document.getElementById("score")) {
        document.getElementById("score").innerText = matchedCount;
        document.getElementById("total-words").innerText = words.length;
    }

    // สร้างการ์ดฝั่งซ้าย (ลำดับเดิมคงที่)
    words.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "card";
        div.dataset.id = item.uniqueId;

        const topRow = document.createElement("div");
        topRow.className = "card-top-row";

        const wordInfo = document.createElement("div");
        wordInfo.className = "word-info";

        const numSpan = document.createElement("span");
        numSpan.className = "num";
        numSpan.innerText = `${index + 1}.`;

        const wordSpan = document.createElement("span");
        wordSpan.className = "word";
        wordSpan.innerText = item.word;

        wordInfo.appendChild(numSpan);
        wordInfo.appendChild(wordSpan);

        const eyeBtn = document.createElement("button");
        eyeBtn.className = "eye-btn";
        eyeBtn.innerText = "👁️";
        eyeBtn.title = "กดเพื่อดูเฉลย";

        topRow.appendChild(wordInfo);
        topRow.appendChild(eyeBtn);

        const answerDiv = document.createElement("div");
        answerDiv.className = "answer-box hidden";
        answerDiv.innerText = `✨ ${item.meaning}`;

        eyeBtn.onclick = (e) => {
            e.stopPropagation();
            answerDiv.classList.toggle("hidden");
            div.classList.toggle("revealed");
        };

        div.appendChild(topRow);
        div.appendChild(answerDiv);

        div.onclick = () => selectWord(div);
        left.appendChild(div);
    });

    // สร้างการ์ดฝั่งขวา
    meanings.forEach(item => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerText = item.meaning;
        div.dataset.id = item.uniqueId;

        div.onclick = () => selectMeaning(div);
        right.appendChild(div);
    });
}

// 4. การเลือกการ์ดฝั่งซ้าย
function selectWord(card) {
    if (card.classList.contains("correct")) return;

    if (first) {
        first.classList.remove("selected");
    }

    first = card;
    first.classList.add("selected");
}

// 5. การเลือกการ์ดฝั่งขวา (ตรวจคำตอบ + ซ่อนการ์ดฝั่งขวา)
function selectMeaning(card) {
    if (first == null || card.classList.contains("correct")) return;

    if (first.dataset.id === card.dataset.id) {
        // ✅ ถ้าตอบถูก
        first.classList.remove("selected", "wrong");
        first.classList.add("correct");

        // 🟢 การ์ดฝั่งขวาค่อยๆ จางและหายไป
        card.style.transition = "all 0.3s ease";
        card.style.opacity = "0";
        card.style.transform = "scale(0.8)";
        setTimeout(() => {
            card.style.display = "none";
        }, 300);

        first.onclick = null;
        card.onclick = null;
        first = null;

        matchedCount++;
        if (document.getElementById("score")) {
            document.getElementById("score").innerText = matchedCount;
        }
    } else {
        // ❌ ถ้าตอบผิด (แสดงสีแดงเตือน)
        const wrongFirst = first;
        const wrongSecond = card;

        wrongFirst.classList.remove("selected");
        wrongFirst.classList.add("wrong");
        wrongSecond.classList.add("wrong");

        first = null;

        setTimeout(() => {
            wrongFirst.classList.remove("wrong");
            wrongSecond.classList.remove("wrong");
        }, 800);
    }
}

// 6. ฟังก์ชันเปิดเฉลยทั้งหมดเพื่อท่องจำ
function revealAll() {
    const leftCards = document.querySelectorAll("#left .card");
    const rightCards = document.querySelectorAll("#right .card");

    leftCards.forEach(leftCard => {
        const answerBox = leftCard.querySelector(".answer-box");
        if (answerBox) {
            answerBox.classList.remove("hidden");
        }
        leftCard.classList.remove("selected", "wrong");
        leftCard.classList.add("correct", "revealed");
        leftCard.onclick = null;
    });

    rightCards.forEach(rightCard => {
        rightCard.classList.remove("wrong");
        rightCard.classList.add("correct");
        rightCard.style.display = "none";
        rightCard.onclick = null;
    });

    first = null;
    matchedCount = leftCards.length;
    if (document.getElementById("score")) {
        document.getElementById("score").innerText = matchedCount;
    }
}

// 7. ผูกปุ่มกดและเริ่มเกม
const revealBtn = document.getElementById("reveal-all");
if (revealBtn) revealBtn.onclick = revealAll;

const restartBtn = document.getElementById("restart");
if (restartBtn) restartBtn.onclick = loadGame;

loadGame();