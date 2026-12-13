import{qt as h}from"./main.js";var l=500;var R=(a,s,c,t)=>{if(!a.persisted||!s)return;let f=Date.now(),r=()=>{let o=c();if(s.value!==o){s.type===`password`?t(s.value):s.value=o;return}Date.now()-f<l&&h(r)};h(r)};export{R as t};
//# debugId=62d9af68-8818-534f-a7da-268542d3a249
//# sourceMappingURL=chunk-BjYF1bWP.js.map