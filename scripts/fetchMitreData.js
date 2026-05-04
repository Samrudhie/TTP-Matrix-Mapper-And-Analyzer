import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STIX_URL = 'https://raw.githubusercontent.com/mitre/cti/master/enterprise-attack/enterprise-attack.json';
const OUTPUT_PATH = path.join(__dirname, '../src/data/fullMitreData.json');

async function main() {
  console.log('Downloading MITRE ATT&CK STIX 2.1 JSON...');
  try {
    const response = await axios.get(STIX_URL);
    const objects = response.data.objects;

    console.log(`Downloaded ${objects.length} objects. Processing...`);

    const tacticsMap = {}; // id -> { id, shortname, name, description }
    const techniquesMap = {}; // id -> { id, externalId, name, description, tactics: [], isSubtechnique, parentId, mitigations: [] }
    const mitigationsMap = {}; // stix_id -> { name, description }
    const relationships = []; // [source, target, type]

    // First pass: Categorize objects
    for (const obj of objects) {
      if (obj.type === 'x-mitre-tactic') {
        const externalId = obj.external_references?.find(ref => ref.source_name === 'mitre-attack')?.external_id;
        tacticsMap[obj.x_mitre_shortname] = {
          id: externalId,
          shortname: obj.x_mitre_shortname,
          name: obj.name,
          description: obj.description || ''
        };
      } else if (obj.type === 'attack-pattern') {
        if (obj.revoked || obj.x_mitre_deprecated) continue;
        
        const externalRef = obj.external_references?.find(ref => ref.source_name === 'mitre-attack');
        const externalId = externalRef ? externalRef.external_id : null;
        if (!externalId) continue;

        const isSubtechnique = obj.x_mitre_is_subtechnique || false;
        let parentId = null;

        // Tactics
        const tactics = [];
        if (obj.kill_chain_phases) {
          for (const phase of obj.kill_chain_phases) {
            if (phase.kill_chain_name === 'mitre-attack') {
              tactics.push(phase.phase_name);
            }
          }
        }

        techniquesMap[obj.id] = {
          stixId: obj.id,
          id: externalId,
          name: obj.name,
          description: obj.description || '',
          tactics: tactics,
          isSubtechnique: isSubtechnique,
          parentId: parentId, // Will populate in relationships pass
          mitigations: []
        };
      } else if (obj.type === 'course-of-action') {
        if (obj.revoked || obj.x_mitre_deprecated) continue;
        mitigationsMap[obj.id] = {
          name: obj.name,
          description: obj.description || ''
        };
      } else if (obj.type === 'relationship') {
        relationships.push(obj);
      }
    }

    // Second pass: Process relationships (Mitigations -> mitigates -> Technique) and (Subtechnique -> subtechnique-of -> Technique)
    for (const rel of relationships) {
      if (rel.relationship_type === 'mitigates') {
        const source = rel.source_ref; // Mitigation
        const target = rel.target_ref; // Technique
        if (mitigationsMap[source] && techniquesMap[target]) {
          techniquesMap[target].mitigations.push(mitigationsMap[source].name);
        }
      } else if (rel.relationship_type === 'subtechnique-of') {
        const source = rel.source_ref; // Subtechnique
        const target = rel.target_ref; // Parent Technique
        if (techniquesMap[source] && techniquesMap[target]) {
          techniquesMap[source].parentId = techniquesMap[target].id;
        }
      }
    }

    // Convert Maps to Arrays and organize
    const tacticsList = Object.values(tacticsMap).sort((a, b) => a.id.localeCompare(b.id)); // Order roughly by TA ID or we can define fixed order
    
    // The fixed order for tactics in the Matrix
    const tacticOrder = [
      "reconnaissance", "resource-development", "initial-access", "execution", 
      "persistence", "privilege-escalation", "defense-evasion", "credential-access", 
      "discovery", "lateral-movement", "collection", "command-and-control", 
      "exfiltration", "impact"
    ];
    
    tacticsList.sort((a, b) => tacticOrder.indexOf(a.shortname) - tacticOrder.indexOf(b.shortname));

    const techniquesList = Object.values(techniquesMap)
        .map(t => ({
            id: t.id,
            name: t.name,
            description: t.description,
            tactics: t.tactics,
            isSubtechnique: t.isSubtechnique,
            parentId: t.parentId,
            mitigations: t.mitigations
        }));

    const fullData = {
      tactics: tacticsList,
      techniques: techniquesList
    };

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(fullData, null, 2));
    console.log(`Success! Saved ${tacticsList.length} tactics and ${techniquesList.length} techniques to ${OUTPUT_PATH}`);

  } catch (error) {
    console.error('Error fetching or processing STIX data:', error);
    process.exit(1);
  }
}

main();
