export type AppSection = 'home' | 'play' | 'explore' | 'profile';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

export type LevelId = 'pagi' | 'siang' | 'sore' | 'jagoan';

export interface NumberLineStepQuestion {
  id: string;
  type: 'number_line';
  sceneTitle: string;
  storyText: string;
  characterEmoji: string;
  minRange: number;
  maxRange: number;
  startPos: number;
  delta1: number;
  delta2?: number;
  targetPos: number;
  hintText: string;
  conceptLabel: string;
}

export interface ThermometerQuestion {
  id: string;
  type: 'thermometer';
  sceneTitle: string;
  storyText: string;
  items: {
    id: string;
    name: string;
    temp: number;
    description: string;
  }[];
  correctItemId: string;
  comparisonRule: 'colder' | 'warmer';
  hintText: string;
  conceptLabel: string;
}

export interface FractionQuestion {
  id: string;
  type: 'fraction';
  sceneTitle: string;
  storyText: string;
  visualKind: 'cake' | 'martabak' | 'jar' | 'watermelon';
  itemName: string;
  totalParts: number;
  targetNumerator: number;
  displayTargetLabel: string;
  additionContext?: {
    firstNum: number;
    secondNum: number;
  };
  equivalentContext?: {
    baseNum: number;
    baseDen: number;
  };
  hintText: string;
  conceptLabel: string;
}

export type GameQuestion =
  | NumberLineStepQuestion
  | ThermometerQuestion
  | FractionQuestion;

export interface LevelConfig {
  id: LevelId;
  orderNumber: string;
  title: string;
  subtitle: string;
  gradeHint: string;
  description: string;
  stickerId: string;
  questions: GameQuestion[];
}

export interface StickerItem {
  id: string;
  title: string;
  caption: string;
  symbol: string;
  accentBg: string;
  accentText: string;
}

export interface DeveloperFact {
  id: string;
  question: string;
  answer: string;
  funDetail: string;
}
