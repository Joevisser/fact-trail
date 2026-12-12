/* The list of Fact Trail games, shared by the hub, archive and stats pages.
   key   = the prefix each game uses to save progress in the browser
   start = the date of puzzle #1 (months count from 0, so 11 = December) */
const GAMES = [
  {id:"countries", name:"Countries", key:"ft",  start:[2026,11,1],  color:"#2140c4"},
  {id:"animals",   name:"Animals",   key:"fta", start:[2026,11,12], color:"#17794a"},
  {id:"movies",    name:"Movies",    key:"ftm", start:[2026,11,12], color:"#8a1c3a"},
  {id:"history",   name:"History",   key:"fth", start:[2026,11,12], color:"#6b4a12"},
  {id:"paintings", name:"Paintings", key:"ftp", start:[2026,11,12], color:"#22566b"}
];
const FT = {
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  today(g){const n=new Date();return Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(...g.start))/864e5)},
  date(g,day){return new Date(g.start[0],g.start[1],g.start[2]+day)},
  day(g,day){return FT.get(g.key+'-day-'+day,null)}
};
