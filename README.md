# TTP Matrix Mapper

**TTP Matrix Mapper** is a high-performance, cybersecurity threat intelligence dashboard designed to map attack vector descriptions directly onto the **MITRE ATT&CK Enterprise Matrix**. 

This project demonstrates expertise in building data-rich React applications, implementing client-side NLP (Natural Language Processing) engines, and integrating complex, real-world datasets like the MITRE ATT&CK STIX 2.1 framework.

## 🚀 Key Features

- **Full MITRE Framework Support**: Includes the complete matrix of 15 tactics and 600+ techniques, including sub-technique aggregation.
- **Custom NLP Mapping Engine**: Uses a high-speed, client-side TF-IDF scoring algorithm for semantic matching.
- **Dynamic Threat Analytics**: Real-time dashboarding with `recharts` to visualize the concentration of identified tactics.
- **Cyberpunk Dashboard Aesthetic**: A high-contrast, premium "threat-intel" dashboard design.

## 📊 Understanding the 'SCORE'

One of the core features of this dashboard is the **Tactic Relevance Score**. It is essential for users and analysts to understand how these numbers are derived:

### The TF-IDF Methodology
The engine uses **Term Frequency - Inverse Document Frequency (TF-IDF)**, a classic NLP algorithm used to determine the importance of words within a document relative to a larger collection.

1.  **Tokenization**: Your input is broken down into "tokens" (individual words), removing common stop-words (e.g., "the", "and") that don't carry technical meaning.
2.  **Weighting**: The engine identifies "significant" terms. A term like "Spearphishing" or "Mimikatz" has a very high **Inverse Document Frequency (IDF)** because it appears in only a few specific MITRE techniques. In contrast, words like "system" or "user" have lower weights.
3.  **Semantic Overlap**: The engine calculates the overlap between your input and the official technical descriptions of all 697 MITRE techniques. 
4.  **Aggregation**: 
    - The individual scores for each technique are calculated based on these weights.
    - The **Tactic Score** in the sidebar is the **sum of all technique scores** within that specific tactic category.

**In simpler terms: A higher score indicates a higher density of unique, specific technical indicators that strongly associate your input with that particular stage of the attack lifecycle.**

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Vanilla CSS (Custom Dashboard Theme)
- **Data Engineering**: Node.js script for parsing MITRE STIX 2.1 JSON
- **NLP**: Custom TF-IDF Scoring Engine
- **Visualizations**: Recharts, Lucide React

## 📦 Setup & Installation

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Fetch latest MITRE data** (Optional - already included in `src/data`):
    ```bash
    node scripts/fetchMitreData.js
    ```
4.  **Run locally**:
    ```bash
    npm run dev
    ```

## 📜 License

MIT License. Dataset & Framework provided by MITRE ATT&CK&reg;.
