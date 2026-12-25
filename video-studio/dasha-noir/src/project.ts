import {makeProject} from '@revideo/core';
import film from './film';
export default makeProject({name:'dasha-noir',scenes:[film],settings:{shared:{background:'#152027',range:[0,Infinity],size:{x:720,y:1280}},preview:{fps:30,resolutionScale:1},rendering:{fps:30,resolutionScale:1,colorSpace:'srgb',exporter:{name:'@revideo/core/wasm'}}}});