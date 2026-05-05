export type SceneName =
  | 'landing'
  | 'backyard'
  | 'frontyard'
  | 'analogCabin'
  | 'memoryCabin';

export type LandingState =
  | 'idle'
  | 'message_popup_open'
  | 'heart_sent'
  | 'orbit_running'
  | 'portal_entering'
  | 'portal_transition'
  | 'scene_change_to_picnic';

export interface Position {
  x: number;
  y: number;
}

export interface Quests {
  memoryCabinVisited: boolean;
  analogCabinVisited: boolean;
  flowersCollected: number;
  flowersQuestDone: boolean;
  heartRecovered: boolean;
}

export interface GameState {
  currentScene: SceneName;
  landingState: LandingState;
  heartSent: boolean;
  portalSequenceCompleted: boolean;

  playerPosition: Position;
  partnerPosition: Position;

  questOpened: boolean;
  questPinned: boolean;

  quests: Quests;

  paperDropped: boolean;
  paperRead: boolean;

  chestUnlocked: boolean;
  chestCutscenePlayed: boolean;
  finalLetterOpened: boolean;
}
