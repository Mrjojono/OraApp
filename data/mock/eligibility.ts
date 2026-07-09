import type { ProductListItem, ProductWithRules, EligibilityResult } from "@/types/eligibility";

export const mockProducts: ProductListItem[] = [
  {
    code: "COMPTES_PART",
    name: "Compte Épargne Plus",
    description: "Épargnez avec un taux rémunérateur attractif",
    category: "ACCOUNT",
    _count: { rules: 4 },
  },
  {
    code: "VISA_CLASSIC",
    name: "Visa Classic",
    description: "La carte de paiement internationale",
    category: "CARD",
    _count: { rules: 3 },
  },
  {
    code: "PRET_PERSO",
    name: "Prêt Personnel",
    description: "Financez vos projets personnels",
    category: "LOAN",
    _count: { rules: 6 },
  },
];

export const mockProductDetail: Record<string, ProductWithRules> = {
  COMPTES_PART: {
    code: "COMPTES_PART",
    name: "Compte Épargne Plus",
    description: "Le Compte Épargne Plus vous permet de constituer une épargne tout en bénéficiant d'un taux d'intérêt attractif. Versements libres, disponible 24h/24.",
    rules: [
      { code: "AGE_MIN", label: "Âge minimum", type: "ELIGIBILITY", field: "age", operator: "GREATER_OR_EQUAL", value: 18, weight: 20, priority: 1 },
      { code: "REVENU_MIN", label: "Revenu minimum", type: "ELIGIBILITY", field: "monthlyIncome", operator: "GREATER_OR_EQUAL", value: 0, weight: 20, priority: 2 },
      { code: "RESIDENCE", label: "Résidence", type: "ELIGIBILITY", field: "residenceCountry", operator: "EQUALS", weight: 15, priority: 3 },
      { code: "ID_PIECE", label: "Pièce d'identité", type: "ELIGIBILITY", field: "hasIdDocument", operator: "EQUALS", value: 1, weight: 15, priority: 4 },
      { code: "FRAIS_TENUE", label: "Frais de tenue de compte", type: "FEE", field: "", value: 0, weight: 0, priority: 1 },
      { code: "PLAFOND_CB", label: "Plafond retrait CB/jour", type: "LIMIT", field: "", value: 500000, weight: 0, priority: 2 },
      { code: "TAUX_REM", label: "Taux rémunérateur", type: "INTEREST", field: "", percentage: 3.5, weight: 0, priority: 3 },
    ],
  },
  VISA_CLASSIC: {
    code: "VISA_CLASSIC",
    name: "Visa Classic",
    description: "La carte de paiement internationale acceptée partout dans le monde. Paiements et retraits en toute sécurité.",
    rules: [
      { code: "AGE_MIN", label: "Âge minimum", type: "ELIGIBILITY", field: "age", operator: "GREATER_OR_EQUAL", value: 18, weight: 25, priority: 1 },
      { code: "REVENU_MIN", label: "Revenu minimum mensuel", type: "ELIGIBILITY", field: "monthlyIncome", operator: "GREATER_OR_EQUAL", value: 150000, weight: 25, priority: 2 },
      { code: "RESIDENCE", label: "Résidence", type: "ELIGIBILITY", field: "residenceCountry", operator: "EQUALS", weight: 20, priority: 3 },
      { code: "FRAIS_CARTE", label: "Frais annuels de carte", type: "FEE", field: "", value: 15000, weight: 0, priority: 1 },
      { code: "PLAFOND_PAIEMENT", label: "Plafond paiement/mois", type: "LIMIT", field: "", value: 2000000, weight: 0, priority: 2 },
    ],
  },
  PRET_PERSO: {
    code: "PRET_PERSO",
    name: "Prêt Personnel",
    description: "Financez vos projets personnels avec un taux avantageux. Montant jusqu'à 10 000 000 XOF.",
    rules: [
      { code: "AGE_MIN", label: "Âge minimum", type: "ELIGIBILITY", field: "age", operator: "GREATER_OR_EQUAL", value: 21, weight: 15, priority: 1 },
      { code: "AGE_MAX", label: "Âge maximum", type: "ELIGIBILITY", field: "age", operator: "LESS_OR_EQUAL", value: 65, weight: 15, priority: 2 },
      { code: "REVENU_MIN", label: "Revenu minimum mensuel", type: "ELIGIBILITY", field: "monthlyIncome", operator: "GREATER_OR_EQUAL", value: 300000, weight: 20, priority: 3 },
      { code: "REVENU_VOL", label: "Volatilité revenus", type: "ELIGIBILITY", field: "revenueVolatilityScore", operator: "LESS_OR_EQUAL", value: 60, weight: 15, priority: 4 },
      { code: "DEBT_RATIO", label: "Taux d'endettement", type: "ELIGIBILITY", field: "debtRatio", operator: "LESS_OR_EQUAL", value: 33, weight: 20, priority: 5 },
      { code: "REMBOURS", label: "Régularité remboursements", type: "ELIGIBILITY", field: "repaymentRegularityScore", operator: "GREATER_OR_EQUAL", value: 60, weight: 15, priority: 6 },
      { code: "TAUX_NOMINAL", label: "Taux nominal annuel", type: "INTEREST", field: "", percentage: 8.5, weight: 0, priority: 1 },
      { code: "FRAIS_DOSSIER", label: "Frais de dossier", type: "FEE", field: "", value: 25000, weight: 0, priority: 2 },
    ],
  },
};

export const mockEligibilityResult: EligibilityResult = {
  productCode: "COMPTES_PART",
  productName: "Compte Épargne Plus",
  productDescription: "Le Compte Épargne Plus vous permet de constituer une épargne tout en bénéficiant d'un taux d'intérêt attractif.",
  hasEligibilityRules: true,
  globalScore: 85,
  maxScore: 100,
  scorePercent: 85,
  status: "ELIGIBLE",
  ruleResults: [
    { ruleId: "1", ruleCode: "AGE_MIN", label: "Âge minimum", status: "PASS", valueSource: "analytics", clientValue: 25, threshold: 18, thresholdMin: null, thresholdMax: null, scoreEarned: 20, scoreMax: 20, message: "Âge minimum satisfait", advice: "Votre âge (25 ans) est vérifié automatiquement" },
    { ruleId: "2", ruleCode: "REVENU_MIN", label: "Revenu minimum", status: "PASS", valueSource: "analytics", clientValue: null, threshold: 0, thresholdMin: null, thresholdMax: null, scoreEarned: 20, scoreMax: 20, message: "Aucun revenu minimum requis", advice: "Aucun revenu minimum requis pour ce produit" },
    { ruleId: "3", ruleCode: "RESIDENCE", label: "Résidence", status: "PASS", valueSource: "analytics", clientValue: "CI", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "Résidence vérifiée", advice: "Votre adresse est enregistrée dans votre profil" },
    { ruleId: "4", ruleCode: "ID_PIECE", label: "Pièce d'identité", status: "PASS", valueSource: "analytics", clientValue: true, threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "CNI valide", advice: "Votre CNI est valide" },
  ],
  infoRules: [
    { ruleId: "5", ruleCode: "FRAIS_TENUE", label: "Frais de tenue de compte", status: "PASS", valueSource: "input", clientValue: "Gratuit", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 0, message: "Gratuit", advice: null },
    { ruleId: "6", ruleCode: "PLAFOND_CB", label: "Plafond retrait CB/jour", status: "PASS", valueSource: "input", clientValue: "500 000 XOF", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 0, message: "500 000 XOF/jour", advice: null },
    { ruleId: "7", ruleCode: "TAUX_REM", label: "Taux rémunérateur", status: "PASS", valueSource: "input", clientValue: "3,5%", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 0, message: "3,5%", advice: null },
  ],
  passedRules: [
    { ruleId: "1", ruleCode: "AGE_MIN", label: "Âge minimum", status: "PASS", valueSource: "analytics", clientValue: 25, threshold: 18, thresholdMin: null, thresholdMax: null, scoreEarned: 20, scoreMax: 20, message: "Âge minimum satisfait", advice: "Votre âge (25 ans) est vérifié automatiquement" },
    { ruleId: "2", ruleCode: "REVENU_MIN", label: "Revenu minimum", status: "PASS", valueSource: "analytics", clientValue: null, threshold: 0, thresholdMin: null, thresholdMax: null, scoreEarned: 20, scoreMax: 20, message: "Aucun revenu minimum requis", advice: "Aucun revenu minimum requis pour ce produit" },
    { ruleId: "3", ruleCode: "RESIDENCE", label: "Résidence", status: "PASS", valueSource: "analytics", clientValue: "CI", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "Résidence vérifiée", advice: "Votre adresse est enregistrée dans votre profil" },
    { ruleId: "4", ruleCode: "ID_PIECE", label: "Pièce d'identité", status: "PASS", valueSource: "analytics", clientValue: true, threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "CNI valide", advice: "Votre CNI est valide" },
  ],
  failedRules: [],
  partialRules: [],
};

export const mockIneligibleResult: EligibilityResult = {
  ...mockEligibilityResult,
  productCode: "PRET_PERSO",
  productName: "Prêt Personnel",
  globalScore: 45,
  maxScore: 100,
  scorePercent: 45,
  status: "NOT_ELIGIBLE",
  passedRules: [
    { ruleId: "1", ruleCode: "AGE_MIN", label: "Âge minimum", status: "PASS", valueSource: "analytics", clientValue: 25, threshold: 21, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "Âge minimum satisfait", advice: "Vous avez 25 ans, l'âge minimum requis est 21 ans" },
    { ruleId: "2", ruleCode: "AGE_MAX", label: "Âge maximum", status: "PASS", valueSource: "analytics", clientValue: 25, threshold: 65, thresholdMin: null, thresholdMax: null, scoreEarned: 15, scoreMax: 15, message: "Âge maximum satisfait", advice: "Vous avez 25 ans, l'âge maximum est 65 ans" },
  ],
  failedRules: [
    { ruleId: "3", ruleCode: "REVENU_MIN", label: "Revenu minimum mensuel", status: "FAIL", valueSource: "analytics", clientValue: 250000, threshold: 300000, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 20, message: "Revenu insuffisant", advice: "Vos revenus mensuels (250 000 XOF) sont inférieurs au minimum requis (300 000 XOF). Essayez d'augmenter vos revenus ou de réduire vos charges." },
    { ruleId: "4", ruleCode: "DEBT_RATIO", label: "Taux d'endettement", status: "FAIL", valueSource: "analytics", clientValue: 45, threshold: 33, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 20, message: "Endettement trop élevé", advice: "Votre taux d'endettement (45%) dépasse le maximum autorisé (33%). Réduisez vos dettes avant de faire une demande." },
    { ruleId: "5", ruleCode: "REMBOURS", label: "Régularité remboursements", status: "PARTIAL", valueSource: "analytics", clientValue: 55, threshold: 60, thresholdMin: null, thresholdMax: null, scoreEarned: 5, scoreMax: 15, message: "Régularité insuffisante", advice: "Votre score de régularité (55/100) est inférieur au seuil requis (60). Continuez à rembourser vos dettes à temps." },
  ],
  partialRules: [],
  ruleResults: [],
  infoRules: [
    { ruleId: "6", ruleCode: "TAUX_NOMINAL", label: "Taux nominal annuel", status: "PASS", valueSource: "input", clientValue: "8,5%", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 0, message: "8,5%", advice: null },
    { ruleId: "7", ruleCode: "FRAIS_DOSSIER", label: "Frais de dossier", status: "PASS", valueSource: "input", clientValue: "25 000 XOF", threshold: null, thresholdMin: null, thresholdMax: null, scoreEarned: 0, scoreMax: 0, message: "25 000 XOF", advice: null },
  ],
};

export function getMockProductByCode(code: string): ProductWithRules | undefined {
  return mockProductDetail[code];
}

export function getMockEligibilityResult(code: string): EligibilityResult {
  if (code === "PRET_PERSO") return mockIneligibleResult;
  return mockEligibilityResult;
}
