declare global {
  interface Window {
    EJS_player: string;
    EJS_pathtodata: string;
    EJS_core: string;
    EJS_gameUrl: string;
    EJS_gameName?: string;
    EJS_startOnLoaded?: boolean;
    EJS_backgroundColor?: string;
    EJS_defaultOptions?: Record<string, string | number | boolean>;
  }
}
export {};