import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_cache",
    displayName: "Cache",

    pos_x: -2000,
    pos_y: 3250,
    scale: 5.5,

    verticalSections: [
        { name: "default", altitudeMax: 10000, altitudeMin: -10000 }
    ],

    mapStyles: [
        {
            name: "Official",
            map: { default: OfficialDefault }
        }
    ]
} satisfies LoadedMap;
