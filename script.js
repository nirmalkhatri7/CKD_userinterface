document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MOBILE MENU TOGGLE ---
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- 2. CONTACT FORM LOGIC ---
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.style.display = 'none';
            if(successMsg) successMsg.style.display = 'block';
        });
    }

    // --- 3. DASHBOARD LOGIC (CKD Analysis) ---
    const analyzeBtn = document.getElementById('analyzeBtn');
    const autoFillBtn = document.getElementById('autoFillBtn');

    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', runCKDAnalysis);
    }

    if (autoFillBtn) {
        autoFillBtn.addEventListener('click', fillRandomData);
    }
});

// --- CKD ANALYSIS ALGORITHM ---
function runCKDAnalysis() {
    // Get values (defaults to 0 or safe strings)
    const sc = parseFloat(document.getElementById('sc').value) || 0;
    const hemo = parseFloat(document.getElementById('hemo').value) || 0;
    const htn = document.getElementById('htn').value;
    const dm = document.getElementById('dm').value;
    const al = parseInt(document.getElementById('al').value);
    const bu = parseFloat(document.getElementById('bu').value) || 0;
    const ane = document.getElementById('ane').value;
    const appet = document.getElementById('appet').value;

    // Calculate Risk Score
    let riskScore = 0;
    let factors = [];

    if (sc > 1.2) { riskScore += 30; factors.push("High Serum Creatinine"); }
    if (hemo > 0 && hemo < 12) { riskScore += 20; factors.push("Low Hemoglobin"); }
    if (htn === 'yes') { riskScore += 15; factors.push("Hypertension"); }
    if (dm === 'yes') { riskScore += 10; factors.push("Diabetes"); }
    if (al > 0) { riskScore += (al * 5); factors.push(`Albumin (Level ${al})`); }
    if (bu > 20) { riskScore += 10; factors.push("High Blood Urea"); }
    if (ane === 'yes') { riskScore += 10; factors.push("Anemia"); }
    if (appet === 'poor') { riskScore += 10; factors.push("Poor Appetite"); }

    if (riskScore > 100) riskScore = 100;

    // Determine Result
    let result = "NotCKD";
    let color = "var(--success)";
    
    if (riskScore > 40) {
        result = "CKD";
        color = "var(--danger)";
    }

    // Update UI
    document.getElementById('placeholder').style.display = 'none';
    const resultBox = document.getElementById('resultBox');
    resultBox.style.display = 'block';

    const predText = document.getElementById('predictionText');
    predText.textContent = result;
    predText.style.color = color;

    const riskBar = document.getElementById('riskBar');
    riskBar.style.width = riskScore + "%";
    riskBar.style.backgroundColor = color;

    const riskPct = document.getElementById('riskPct');
    riskPct.textContent = riskScore + "% Probability";

    const factorList = document.getElementById('factorList');
    factorList.innerHTML = factors.length > 0 
        ? factors.map(f => `<li>${f}</li>`).join('') 
        : "<li>No major risk factors.</li>";
}

// --- UTILITY: AUTO FILL DATA ---
function fillRandomData() {
    const ids = ['age', 'bp', 'sg', 'bgr', 'bu', 'sc', 'sod', 'pot', 'hemo', 'pcv', 'wbcc', 'rbcc'];
    const vals = [48, 80, 1.020, 121, 36, 1.2, 135, 4.5, 15.4, 44, 7800, 5.2];
    
    ids.forEach((id, index) => {
        document.getElementById(id).value = vals[index];
    });

    // Dropdowns
    document.getElementById('al').value = 1;
    document.getElementById('su').value = 0;
    document.getElementById('rbc').value = "normal";
    document.getElementById('pc').value = "normal";
    document.getElementById('pcc').value = "notpresent";
    document.getElementById('ba').value = "notpresent";
    document.getElementById('htn').value = "yes";
    document.getElementById('dm').value = "yes";
    document.getElementById('cad').value = "no";
    document.getElementById('appet').value = "good";
    document.getElementById('pe').value = "no";
    document.getElementById('ane').value = "no";
}