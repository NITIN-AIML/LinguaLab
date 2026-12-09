
// ==========================================
// LinguaLab - Frontend JavaScript
// ==========================================

// DOM Elements
const mainText = document.getElementById("mainText");
const wordCount = document.getElementById("wordCount");
const analysisResult = document.getElementById("analysisResult");

const API_URL = "/api";

// Store Chart.js instances
let corpusCharts = [];


// ==========================================
// 1. WORD COUNTER
// ==========================================

if (mainText && wordCount) {
    mainText.addEventListener("input", () => {
        const text = mainText.value.trim();
        const count = text ? text.split(/\s+/).length : 0;

        wordCount.textContent = `${count} words`;
    });
}


// ==========================================
// 2. CLEAR TEXT
// ==========================================

function clearText() {
    if (!mainText || !analysisResult) return;

    mainText.value = "";

    if (wordCount) {
        wordCount.textContent = "0 words";
    }

    destroyCorpusCharts();

    analysisResult.innerHTML = `
        <div class="empty-state">
            <span>✳</span>
            <h3>Your analysis will appear here</h3>
            <p>Enter text and select an analysis module.</p>
        </div>
    `;
}


// ==========================================
// 3. SAFE HTML ESCAPING
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ==========================================
// 4. REUSABLE TABLE GENERATOR
// ==========================================

function createTable(headers, rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
        return `<p class="muted">No results available.</p>`;
    }

    return `
        <div class="table-wrapper">
            <table class="data-table">
                <thead>
                    <tr>
                        ${headers.map(header =>
                            `<th>${escapeHTML(header)}</th>`
                        ).join("")}
                    </tr>
                </thead>

                <tbody>
                    ${rows.map(row => `
                        <tr>
                            ${row.map(value =>
                                `<td>${escapeHTML(value)}</td>`
                            ).join("")}
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}


// ==========================================
// 5. TEXT PREPROCESSING RESULTS
// ==========================================

function renderPreprocessing(data) {
    const tokens = data.tokens || [];

    return `
        <div class="result-heading">
            <h3>Text Preprocessing</h3>

            <div class="result-stats">
                <span>${data.token_count ?? 0} Tokens</span>
                <span>${data.unique_words ?? 0} Unique Lemmas</span>
            </div>
        </div>

        ${createTable(
            ["Word", "Lemma", "POS", "Tag", "Stopword"],
            tokens.map(token => [
                token.word,
                token.lemma,
                token.pos,
                token.tag,
                token.is_stopword ? "Yes" : "No"
            ])
        )}
    `;
}


// ==========================================
// 6. GRAMMAR ANALYSIS RESULTS
// ==========================================


function renderGrammar(data) {
    const grammar = data.grammar || [];
    const entities = data.named_entities || [];
    const sentences = data.sentence_analysis || [];

    return `
        <div class="result-heading">
            <h3>Grammar Analysis</h3>

            <div class="result-stats">
                <span>${data.total_words ?? 0} Words Analysed</span>
                <span>${entities.length} Named Entities</span>
                <span>${sentences.length} Sentences</span>
            </div>
        </div>

        <h3 class="subheading">Part of Speech Analysis</h3>

        ${createTable(
            ["Word", "Part of Speech", "Grammar Tag", "Description"],
            grammar.map(token => [
                token.word,
                token.part_of_speech,
                token.grammar_tag,
                token.description
            ])
        )}

        <h3 class="subheading">Dependency Parsing</h3>

        ${createTable(
            ["Word", "Dependency", "Description", "Head"],
            grammar.map(token => [
                token.word,
                token.dependency,
                token.dependency_description,
                token.head
            ])
        )}

        <h3 class="subheading">Sentence Analysis</h3>

        ${createTable(
            ["Sentence", "Root Verb", "Root POS"],
            sentences.map(sentence => [
                sentence.text,
                sentence.root_verb || "Not identified",
                sentence.root_pos || "Not identified"
            ])
        )}

        <h3 class="subheading">Named Entities</h3>

        ${createTable(
            ["Entity", "Category", "Description"],
            entities.map(entity => [
                entity.text,
                entity.label,
                entity.description
            ])
        )}
    `;
}

// ==========================================
// 7. CORPUS ANALYSIS RESULTS
// ==========================================

function renderCorpus(data) {
    const topWords = data.top_words || [];
    const ngrams = data.ngrams || {};

    let html = `
        <div class="result-heading">
            <h3>Corpus Analytics Dashboard</h3>

            <div class="result-stats">
                <span>${data.total_words ?? 0} Total Words</span>
                <span>${data.filtered_words ?? 0} Filtered Words</span>
                <span>${data.unique_words ?? 0} Unique Words</span>
            </div>
        </div>

        <div class="chart-grid">

            <div class="chart-card">
                <h3>Top Word Frequency</h3>
                <canvas id="frequencyChart"></canvas>
            </div>

            <div class="chart-card">
                <h3>Word Distribution</h3>
                <canvas id="distributionChart"></canvas>
            </div>

            <div class="chart-card full-chart">
                <h3>Bigram Frequency</h3>
                <canvas id="bigramChart"></canvas>
            </div>

        </div>

        <h3 class="subheading">Detailed Word Frequency</h3>

        ${createTable(
            ["Word", "Frequency"],
            topWords.map(item => [
                item.word,
                item.count
            ])
        )}
    `;

    // Display N-gram tables
    for (const [name, items] of Object.entries(ngrams)) {
        html += `
            <h3 class="subheading">${escapeHTML(name)}</h3>

            ${createTable(
                ["Term", "Frequency"],
                (items || []).map(item => [
                    item.term,
                    item.count
                ])
            )}
        `;
    }

    return html;
}


// ==========================================
// 8. LANGUAGE DETECTION RESULTS
// ==========================================

function renderLanguage(data) {
    if (data.error) {
        return `
            <p class="muted">${escapeHTML(data.error)}</p>
        `;
    }

    const probabilities = data.probabilities || [];
    const languageCode = data.language_code || "Unknown";

    return `
        <div class="result-heading">
            <h3>Language Detection</h3>

            <div class="language-card">
                <span class="language-code">
                    ${escapeHTML(languageCode.toUpperCase())}
                </span>

                <p>Detected Language Code</p>
            </div>
        </div>

        ${createTable(
            ["Language Code", "Confidence"],
            probabilities.map(item => [
                item.language,
                `${(Number(item.confidence) * 100).toFixed(2)}%`
            ])
        )}
    `;
}


// ==========================================
// 9. DISPLAY ANALYSIS RESULTS
// ==========================================

function displayResult(module, data) {
    const renderers = {
        preprocess: renderPreprocessing,
        grammar: renderGrammar,
        corpus: renderCorpus,
        language: renderLanguage
    };

    if (!renderers[module]) {
        throw new Error("Unknown analysis module.");
    }

    analysisResult.innerHTML = renderers[module](data);

    // Draw charts only after the corpus HTML exists
    if (module === "corpus") {
        drawCorpusCharts(data);
    } else {
        destroyCorpusCharts();
    }
}


// ==========================================
// 10. DESTROY OLD CHARTS
// ==========================================

function destroyCorpusCharts() {
    corpusCharts.forEach(chart => {
        chart.destroy();
    });

    corpusCharts = [];
}


// ==========================================
// 11. CORPUS CHARTS USING CHART.JS
// ==========================================

function drawCorpusCharts(data) {
    destroyCorpusCharts();

    if (typeof Chart === "undefined") {
        console.error(
            "Chart.js is not loaded. Check the Chart.js script in index.html."
        );
        return;
    }

    const words = data.top_words || [];
    const ngrams = data.ngrams || {};
    const bigrams = ngrams["2-grams"] || [];

    // --------------------------------------
    // CHART 1: TOP WORD FREQUENCY
    // --------------------------------------

    const frequencyCanvas =
        document.getElementById("frequencyChart");

    if (frequencyCanvas && words.length > 0) {
        const chart = new Chart(frequencyCanvas, {
            type: "bar",

            data: {
                labels: words.map(item => item.word),

                datasets: [{
                    label: "Word Frequency",

                    data: words.map(item => item.count),

                    backgroundColor: "#7c9cff",

                    borderRadius: 6
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,

                        ticks: {
                            precision: 0,
                            color: "#c6d2e6"
                        },

                        grid: {
                            color: "rgba(255,255,255,0.08)"
                        }
                    },

                    x: {
                        ticks: {
                            color: "#c6d2e6"
                        },

                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

        corpusCharts.push(chart);
    }


    // --------------------------------------
    // CHART 2: WORD DISTRIBUTION
    // --------------------------------------

    const distributionCanvas =
        document.getElementById("distributionChart");

    if (distributionCanvas && words.length > 0) {
        const chart = new Chart(distributionCanvas, {
            type: "doughnut",

            data: {
                labels: words.map(item => item.word),

                datasets: [{
                    data: words.map(item => item.count),

                    backgroundColor: [
                        "#7c9cff",
                        "#45d6a0",
                        "#b18aff",
                        "#f0b86e",
                        "#ef829c",
                        "#56c5d0",
                        "#a3b5d6",
                        "#d9a7ff",
                        "#e5c76b",
                        "#7bca91"
                    ],

                    borderWidth: 2,

                    borderColor: "#0e1729"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        position: "bottom",

                        labels: {
                            color: "#c6d2e6",
                            padding: 12
                        }
                    }
                }
            }
        });

        corpusCharts.push(chart);
    }


    // --------------------------------------
    // CHART 3: BIGRAM FREQUENCY
    // --------------------------------------

    const bigramCanvas =
        document.getElementById("bigramChart");

    if (bigramCanvas && bigrams.length > 0) {
        const chart = new Chart(bigramCanvas, {
            type: "bar",

            data: {
                labels: bigrams.map(item => item.term),

                datasets: [{
                    label: "Bigram Frequency",

                    data: bigrams.map(item => item.count),

                    backgroundColor: "#45d6a0",

                    borderRadius: 6
                }]
            },

            options: {
                indexAxis: "y",

                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    x: {
                        beginAtZero: true,

                        ticks: {
                            precision: 0,
                            color: "#c6d2e6"
                        },

                        grid: {
                            color: "rgba(255,255,255,0.08)"
                        }
                    },

                    y: {
                        ticks: {
                            color: "#c6d2e6"
                        },

                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

        corpusCharts.push(chart);
    }
}


// ==========================================
// 12. RUN NLP ANALYSIS
// ==========================================

async function runAnalysis(module) {
    if (!mainText || !analysisResult) {
        console.error("Required page elements were not found.");
        return;
    }

    const text = mainText.value.trim();

    if (!text) {
        alert("Please enter some text first.");
        return;
    }

    analysisResult.innerHTML = `
        <p class="muted">Analysing your text...</p>
    `;

    destroyCorpusCharts();

    try {
        const response = await fetch(`${API_URL}/${module}`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: text
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Analysis failed."
            );
        }

        displayResult(module, data);

    } catch (error) {
        analysisResult.textContent =
            `Error: ${error.message}`;

        console.error("Analysis error:", error);
    }
}


// ==========================================
// 13. SEMANTIC SIMILARITY
// ==========================================

async function compareTexts() {
    const textOneElement =
        document.getElementById("textOne");

    const textTwoElement =
        document.getElementById("textTwo");

    const result =
        document.getElementById("similarityResult");

    if (!textOneElement || !textTwoElement || !result) {
        console.error("Similarity section elements were not found.");
        return;
    }

    const text1 = textOneElement.value.trim();
    const text2 = textTwoElement.value.trim();

    if (!text1 || !text2) {
        alert("Please enter both documents.");
        return;
    }

    result.innerHTML = `
        <p class="muted">Comparing documents...</p>
    `;

    try {
        const response = await fetch(`${API_URL}/similarity`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text1: text1,
                text2: text2
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Comparison failed."
            );
        }

        const percentage = Number(data.similarity_percentage);
        const safePercentage = Number.isFinite(percentage)
            ? Math.max(0, Math.min(100, percentage))
            : 0;

        result.innerHTML = `
            <h3>Similarity Analysis</h3>

            <div class="similarity-score">
                ${safePercentage.toFixed(2)}%
            </div>

            <div class="similarity-track">
                <div
                    class="similarity-fill"
                    style="width: ${safePercentage}%"
                ></div>
            </div>

            <p class="muted">
                Method: ${escapeHTML(data.method)}
            </p>

            <p class="muted">
                Cosine similarity:
                ${escapeHTML(data.similarity_score)}
            </p>

            <p class="muted">
                This score represents semantic similarity using
                contextual sentence embeddings and cosine similarity.
            </p>
        `;

    } catch (error) {
        result.textContent =
            `Error: ${error.message}`;

        console.error("Similarity error:", error);
    }
}
