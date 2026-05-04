import mitreData from '../data/fullMitreData.json';

const stopWords = new Set(["the", "and", "a", "an", "in", "to", "of", "is", "for", "on", "with", "by", "as", "it", "that", "this", "or", "from", "are", "be", "can", "may"]);

const tokenize = (text) => {
  if (!text) return [];
  // lowercase and extract words (3 chars or more)
  const matches = text.toLowerCase().match(/\b[a-z]{3,}\b/g);
  if (!matches) return [];
  return matches.filter(word => !stopWords.has(word));
};

// Build TF-IDF data structures
const totalDocs = mitreData.techniques.length;
const docFrequencies = {}; // word -> number of docs containing it
const docTFs = {}; // docId -> { word: tf }

mitreData.techniques.forEach(tech => {
  // Combine name (weighted heavily) and description
  const text = `${tech.name} ${tech.name} ${tech.name} ${tech.description || ''}`;
  const tokens = tokenize(text);
  
  const tf = {};
  const uniqueTokens = new Set();
  
  tokens.forEach(token => {
    tf[token] = (tf[token] || 0) + 1;
    uniqueTokens.add(token);
  });
  
  docTFs[tech.id] = tf;
  
  uniqueTokens.forEach(token => {
    docFrequencies[token] = (docFrequencies[token] || 0) + 1;
  });
});

// Calculate IDF
const getIDF = (term) => {
  const df = docFrequencies[term] || 0;
  if (df === 0) return 0;
  return Math.log(totalDocs / df);
};

export const analyzeText = (text) => {
  if (!text || text.trim() === '') return {};

  const inputTokens = tokenize(text);
  if (inputTokens.length === 0) return {};

  // Count TF for input
  const inputTF = {};
  inputTokens.forEach(t => {
    inputTF[t] = (inputTF[t] || 0) + 1;
  });

  const scores = {};

  mitreData.techniques.forEach(tech => {
    const techTF = docTFs[tech.id];
    let score = 0;

    Object.keys(inputTF).forEach(term => {
      if (techTF[term]) {
        // TF-IDF score for this term against this document
        const tf = techTF[term]; // raw term frequency in doc
        const idf = getIDF(term);
        // Weight by input frequency
        score += tf * idf * inputTF[term];
      }
    });

    if (score > 0) {
      // Normalize or scale score so it fits a nice heatmap (e.g., 1-5 scale later)
      scores[tech.id] = score;
    }
  });

  return scores;
};
