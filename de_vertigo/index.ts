import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";
import OfficialLower from "./radar_lower.png";

export default {
    mapName: "de_vertigo",
    displayName: "Vertigo",

    pos_x: -3168,
    pos_y: 1762,
    scale: 4,

    verticalSections: [
        { name: "default", altitudeMax: 20000, altitudeMin: 11700 },
        { name: "lower", altitudeMax: 11700, altitudeMin: -10000 }
    ],

    mapStyles: [
        {
            name: "Official",
            map: { default: OfficialDefault, lower: OfficialLower }
        }
    ]
} satisfies LoadedMap;
