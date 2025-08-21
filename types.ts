
export enum LesionType {
  MELANOMA = "Melanoma",
  BASAL_CELL_CARCINOMA = "Basal Cell Carcinoma",
  SQUAMOUS_CELL_CARCINOMA = "Squamous Cell Carcinoma",
  BENIGN = "Benign Lesion",
  UNKNOWN = "Undetermined"
}

export interface AnalysisResult {
  lesionType: LesionType;
  isMalignant: boolean;
  confidence: number;
  explanation: string;
  recommendation: string;
  lesionTypeExplanation: string;
}