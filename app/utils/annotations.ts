export type AlgorithmMark = { start:number;end:number;kind:'trigger'|'setup'|'insert'|'rotation'|'fingertrick';label:string;emphasis:boolean;regrip:boolean;note:string }
export type StudyBox = {id:string;kind:'fingertrick'|'tip'|'recognition'|'warning';title:string;body:string;moves:string}
