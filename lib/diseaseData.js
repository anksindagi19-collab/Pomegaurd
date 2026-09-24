// ============================================================================
// PomeGaurd Disease Data Layer
// Single source of truth for all disease information used across the app.
// The AI model's output labels (CLASS_LABELS) must stay in sync with the
// keys of DISEASES below.
// ============================================================================

export const CLASS_LABELS = [
  "Alternaria",
  "Anthracnose",
  "Bacterial Blight",
  "Cercospora",
  "Healthy",
];

// Confidence below this threshold is flagged as an uncertain prediction.
export const LOW_CONFIDENCE_THRESHOLD = 60;

export const DISEASES = {
  Alternaria: {
    name: "Alternaria Fruit Spot",
    isHealthy: false,
    severity: "Moderate",
    description:
      "A fungal disease caused by Alternaria species that produces dark, irregular spots on pomegranate fruit and leaves, most active in humid conditions.",
    symptoms: [
      "Small dark brown to black spots on the fruit rind",
      "Spots enlarge and develop concentric rings over time",
      "Premature yellowing and dropping of leaves",
      "Sunken lesions on ripening fruit",
    ],
    causes: [
      "Fungal spores spread by wind, rain, and irrigation splash",
      "High humidity combined with warm temperatures",
      "Poor air circulation within dense canopies",
      "Wounds on fruit or leaves from insects or handling",
    ],
    treatment: [
      "Remove and destroy infected fruit and leaves",
      "Apply a recommended fungicide (e.g. copper-based or azoxystrobin) at first sign of infection",
      "Improve orchard drainage to reduce standing moisture",
      "Consult a local agricultural extension officer for approved fungicide dosages",
    ],
    prevention: [
      "Prune regularly to improve airflow and sunlight penetration",
      "Avoid overhead irrigation late in the day",
      "Remove fallen leaves and fruit debris promptly",
      "Rotate fungicide classes to prevent resistance build-up",
    ],
  },
  Anthracnose: {
    name: "Anthracnose",
    isHealthy: false,
    severity: "High",
    description:
      "A destructive fungal disease (Colletotrichum spp.) that causes sunken, water-soaked lesions on fruit, often leading to significant post-harvest losses.",
    symptoms: [
      "Sunken, circular lesions with dark borders on fruit",
      "Pinkish spore masses visible in humid conditions",
      "Fruit rot spreading rapidly after harvest",
      "Twig dieback and leaf blighting in severe cases",
    ],
    causes: [
      "Fungal infection favored by warm, wet weather",
      "Spread through splashing rain and contaminated tools",
      "Infected plant debris left in the orchard",
      "Wounded or over-ripe fruit are especially susceptible",
    ],
    treatment: [
      "Remove and destroy infected fruit immediately",
      "Apply fungicide sprays (e.g. carbendazim or mancozeb) as recommended locally",
      "Ensure proper post-harvest handling to avoid bruising",
      "Seek guidance from a plant pathologist for severe outbreaks",
    ],
    prevention: [
      "Practice field sanitation and remove crop debris",
      "Avoid harvesting fruit during wet conditions",
      "Maintain adequate spacing between trees",
      "Use disease-free planting material",
    ],
  },
  "Bacterial Blight": {
    name: "Bacterial Blight",
    isHealthy: false,
    severity: "Critical",
    description:
      "A serious bacterial disease (Xanthomonas axonopodis pv. punicae) causing leaf, stem, and fruit cracking that can severely reduce marketable yield.",
    symptoms: [
      "Small, water-soaked spots on leaves that turn dark brown",
      "Irregular cracking and oozing lesions on fruit surface",
      "Premature fruit drop",
      "Dieback of twigs and stem cankers",
    ],
    causes: [
      "Bacterial spread via wind-driven rain and insects",
      "Contaminated pruning tools and infected planting material",
      "Warm, humid weather with frequent rainfall",
      "Wounds from thorns, hail, or mechanical damage",
    ],
    treatment: [
      "Prune out and destroy infected plant parts",
      "Apply copper-based bactericides as advised by local experts",
      "Disinfect pruning tools between cuts",
      "Report severe outbreaks to a local agricultural authority",
    ],
    prevention: [
      "Plant certified disease-free saplings",
      "Avoid working in orchards during or right after rain",
      "Maintain balanced fertilization to avoid excess soft growth",
      "Establish windbreaks to reduce wind-driven spread",
    ],
  },
  Cercospora: {
    name: "Cercospora Leaf & Fruit Spot",
    isHealthy: false,
    severity: "Moderate",
    description:
      "A fungal disease that produces circular blemishes and premature leaf drop, weakening the tree and reducing fruit quality.",
    symptoms: [
      "Circular grayish-brown spots with a defined margin",
      "Premature yellowing and shedding of leaves",
      "Surface blemishes on fruit rind",
      "Reduced vigor in heavily infected trees",
    ],
    causes: [
      "Fungal spores spread by rain splash and wind",
      "Extended leaf wetness periods",
      "Overcrowded planting reducing air circulation",
      "Nutrient-stressed or weakened trees",
    ],
    treatment: [
      "Apply a suitable fungicide at early symptom onset",
      "Remove heavily infected leaves and fruit",
      "Improve orchard ventilation through pruning",
      "Follow local extension guidance for spray schedules",
    ],
    prevention: [
      "Ensure adequate tree spacing at planting",
      "Avoid excess nitrogen fertilization",
      "Clear fallen leaf litter each season",
      "Monitor regularly during humid months",
    ],
  },
  Healthy: {
    name: "Healthy",
    isHealthy: true,
    severity: "None",
    description:
      "No signs of disease were detected. The fruit appears healthy with no visible spots, lesions, or discoloration.",
    symptoms: ["Uniform rind color and texture", "No spots, cracks, or lesions visible"],
    causes: [],
    treatment: [
      "No treatment required",
      "Continue routine monitoring for early signs of disease",
    ],
    prevention: [
      "Maintain regular orchard sanitation",
      "Keep up seasonal pruning and balanced fertilization",
      "Continue periodic scans to catch issues early",
    ],
  },
};

export function getDiseaseInfo(label) {
  return DISEASES[label] ?? null;
}
