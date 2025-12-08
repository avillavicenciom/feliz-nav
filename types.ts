export interface StyleOption {
  id: string;
  name: string;
  thumbnailUrl: string;
  promptModifier: string;
}

export interface CardState {
  imageSrc: string;
  uploadedImageBase64: string | null;
  message: string;
  selectedStyleId: string;
  editPrompt: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
