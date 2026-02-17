const importanceW = { A: 1, B: 0.7, C: 0.5 };
const difficultyW = { E: 0.6, M: 1, H: 1.4 };
const typeW = { Practical: 1.1, Theory: 1.0 };

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function getSpeedFactor(time, expected) {
    if (time > 2 * expected) return 0.8;
    if (time > 1.5 * expected) return 0.9;
    return 1;
}

function computeQuestionScore(q) {
    let base = q.correct ? q.marks : -q.neg_marks;

    let weighted = base *
        importanceW[q.importance] *
        difficultyW[q.difficulty] *
        typeW[q.type];

    weighted *= getSpeedFactor(q.time_spent_sec, q.expected_time_sec);

    if (q.marked_review && !q.correct) weighted *= 0.9;
    if (q.revisits > 0 && q.correct) weighted += 0.2 * q.marks;

    return weighted;
}

function groupBy(arr, key) {
    return arr.reduce((acc, x) => {
        acc[x[key]] = acc[x[key]] || [];
        acc[x[key]].push(x);
        return acc;
    }, {});
}

function computeConceptWeights(concepts) {
    return concepts.map(c => {
        const wrongOnce = c.wrongCount > 0 ? 1 : 0;
        const importance = importanceW[c.importanceAvg];
        const speed = c.avgSpeed < 1 ? 1 : (c.avgSpeed < 1.5 ? 0.7 : 0.4);
        const diagnostic = 1 - (c.sqi / 100);

        const weight = 0.4 * wrongOnce + 0.25 * importance + 0.2 * speed + 0.15 * diagnostic;
        return { ...c, weight };
    }).sort((a, b) => b.weight - a.weight);
}

exports.computeSQIEngine = (data) => {
    const attempts = data.attempts;

    let totalWeighted = 0;
    let maxPossible = 0;

    const conceptMap = {};

    attempts.forEach(q => {
        const score = computeQuestionScore(q);
        totalWeighted += score;
        maxPossible += q.marks * 1.4; // theoretical max

        const key = q.concept;
        if (!conceptMap[key]) conceptMap[key] = [];
        conceptMap[key].push({ ...q, score });
    });

    const overallSQI = clamp((totalWeighted / maxPossible) * 100, 0, 100).toFixed(2);

    const concepts = Object.entries(conceptMap).map(([name, qs]) => {
        const sum = qs.reduce((a, b) => a + b.score, 0);
        const max = qs.reduce((a, b) => a + b.marks * 1.4, 0);
        const sqi = clamp((sum / max) * 100, 0, 100);

        return {
            concept: name,
            sqi,
            wrongCount: qs.filter(q => !q.correct).length,
            importanceAvg: qs[0].importance,
            avgSpeed: qs.reduce((a, b) => a + (b.time_spent_sec / b.expected_time_sec), 0) / qs.length
        };
    });

    const rankedConcepts = computeConceptWeights(concepts);

    const payload = {
        student_id: data.student_id,
        overall_sqi: overallSQI,
        focus_concepts: rankedConcepts,
        metadata: {
            engine: "sqi-v0.1",
            computed_at: new Date().toISOString()
        }
    };

    return { overall_sqi: overallSQI, payload };
};
