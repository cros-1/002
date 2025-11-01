// themes.js — 30+ preset themes
export const THEMES = [
  {name:'Light (Default)', id:'light', primary:'#1f4bff'},
  {name:'Dark', id:'dark', primary:'#6e95ff'},
  {name:'Royal Blue', id:'royal', primary:'#2d4dff'},
  {name:'Sapphire', id:'sapphire', primary:'#355CFF'},
  {name:'Ocean', id:'ocean', primary:'#0ba7ff'},
  {name:'Sky', id:'sky', primary:'#56b2ff'},
  {name:'Azure', id:'azure', primary:'#007bff'},
  {name:'Indigo', id:'indigo', primary:'#5a67d8'},
  {name:'Violet', id:'violet', primary:'#7c4dff'},
  {name:'Magenta', id:'magenta', primary:'#ff3296'},
  {name:'Rose', id:'rose', primary:'#ff5a7a'},
  {name:'Coral', id:'coral', primary:'#ff7f6a'},
  {name:'Sunset', id:'sunset', primary:'#ff8a3d'},
  {name:'Amber', id:'amber', primary:'#ffb300'},
  {name:'Gold', id:'gold', primary:'#caa43c'},
  {name:'Bronze', id:'bronze', primary:'#b87333'},
  {name:'Emerald', id:'emerald', primary:'#2ecc71'},
  {name:'Mint', id:'mint', primary:'#2bd4a7'},
  {name:'Teal', id:'teal', primary:'#14b8a6'},
  {name:'Forest', id:'forest', primary:'#0e9f6e'},
  {name:'Lime', id:'lime', primary:'#84cc16'},
  {name:'Chocolate', id:'choco', primary:'#8d4b20'},
  {name:'Slate', id:'slate', primary:'#64748b'},
  {name:'Steel', id:'steel', primary:'#4b5563'},
  {name:'Graphite', id:'graphite', primary:'#374151'},
  {name:'Obsidian', id:'obsidian', primary:'#0ea5e9'},
  {name:'Glass Blue', id:'glassblue', primary:'#6ea8ff'},
  {name:'Neon Cyan', id:'neon-cyan', primary:'#00fff0'},
  {name:'Neon Purple', id:'neon-purple', primary:'#b388ff'},
  {name:'Platinum', id:'platinum', primary:'#aab6c8'},
  {name:'Silver', id:'silver', primary:'#b0bec5'},
  {name:'Cream', id:'cream', primary:'#ffd7a6'},
  {name:'Peach', id:'peach', primary:'#ffb199'}
];
export function applyTheme(primary){
  document.documentElement.style.setProperty('--primary', primary);
  document.documentElement.style.setProperty('--primary-2', primary);
}
