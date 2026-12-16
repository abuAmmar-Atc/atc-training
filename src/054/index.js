// 054 Surveillance Control (theory): common modules 1–4, then the APS track (M5A, M6A) and the ACS track (M5C, M6C).
import { COMMON_054 } from './common.js';
import { TRACK_054 } from './tracks.js';
import { spread } from '../lib/kit.js';
export const MODULES = spread([...COMMON_054, ...TRACK_054], 4);
