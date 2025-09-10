// onboardingStore.ts a custom memory bucket
// updating and filling in data from various pages and at the end dropping
// it into the backend

export type OnboardingData = {
  name?: string;
  age?: string;
  studentId?: string;
  grade?: string;
  gender?: "Male" | "Female" | "Other";
  guardianName?: string;
  emergencyNumber?: string;
  guardianRelation?: "Parent" | "Sibling" | "Relative" | "Family Friend";
  existingConditions?: string[];
  commlevel?: string;
  lang?: string;
  commaids?: string[];
  instructionstep?: string[];
  emotions?: string[];
  interests?: string[];
  hypersensitive?: string[];
  hypersensitivities?: string[];
  hyposensitivities?: string[];
  interestPleasure?: string;
  feelingDown?: string;
  troubleSleeping?: string;
  feelingTired?: string;
  poorAppetite?: string;
  feelingBad?: string;
  troubleConcentrating?: string;
  movingSpeaking?: string;
  thoughtsSelfHarm?: string;
  feelingNervous?: string;
  notAbleToStopWorrying?: string;
  worryingTooMuch?: string;
  troubleRelaxing?: string;
  beingRestless?: string;
  easilyAnnoyed?: string;
  feelingAfraid?: string;
  user?: string; // logged-in user ID
};

// temp object
let onboardingData: OnboardingData = {};

// updateFunctions merges new func into existing
export const setOnboardingData = (newData: Partial<OnboardingData>) => {
  onboardingData = { ...onboardingData, ...newData };
};

// getter func
export const getOnboardingData = (): OnboardingData => {
  return onboardingData;
};

// reset FFunction use only for V2 Future generations
export const resetOnboardingData = () => {
  onboardingData = {};
};
