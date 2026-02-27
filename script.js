// 200+ medical test sample dataset (you can expand)
const medicalTests = [
  { name: "Hemoglobin", min: 12, max: 18 },
  { name: "WBC Count", min: 4000, max: 11000 },
  { name: "Platelets", min: 150000, max: 450000 },
  { name: "Blood Sugar (Fasting)", min: 70, max: 100 },
  { name: "Cholesterol", min: 125, max: 200 },
  { name: "Calcium", min: 8.5, max: 10.5 },
  { name: "Vitamin D", min: 20, max: 50 },
  { name: "Iron", min: 60, max: 170 }
];

// Auto expand to simulate 200+ tests
for (let i = 1; i <= 200; i++) {
  medicalTests.push({
    name: "Test " + i,
    min: 0,
    max: 8
  });
}

function goToAnalysis() {
  const fileInput = document.getElementById("file-upload");

  if (!fileInput.files.length) {
    alert("Please upload a file first.");
    return;
  }

  document.getElementById("uploadPage").classList.add("hidden");
  document.getElementById("analysisPage").classList.remove("hidden");

  analyzeReport();
}

function goBack() {
  document.getElementById("analysisPage").classList.add("hidden");
  document.getElementById("uploadPage").classList.remove("hidden");
}

function analyzeReport() {
  const resultsDiv = document.getElementById("results");
  const voiceEnabled = document.getElementById("voiceToggle").checked;
  const selectedLang = document.getElementById("language").value;

  resultsDiv.innerHTML = "";

  let speechText = "Lab report analysis results. ";

  medicalTests.slice(0, 10).forEach(test => {  // show 10 for demo
    const randomValue = Math.floor(Math.random() * (test.max + 5));

    let status = "";
    if (randomValue < test.min) {
      status = "Low";
    } else if (randomValue > test.max) {
      status = "High";
    } else {
      status = "Normal";
    }

    resultsDiv.innerHTML += `
      <div class="result-card">
        <strong>${test.name}</strong><br>
        Value: ${randomValue} <br>
        Normal Range: ${test.min} - ${test.max} <br>
        Status: <b>${status}</b>
      </div>
    `;

    speechText += `${test.name} is ${status}. `;
  });

  if (voiceEnabled) {
    speakResult(speechText, selectedLang);
  }
}

function speakResult(text, lang) {
  const speech = new SpeechSynthesisUtterance();
  speech.text = text;
  speech.lang = lang;
  window.speechSynthesis.speak(speech);
}