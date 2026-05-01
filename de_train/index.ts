import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";
import OfficialLower from "./radar_lower.png";

export default {
    mapName: "de_train",
    displayName: "Train",

    pos_x: -2308,
    pos_y: 2078,
    scale: 4.082077,

    verticalSections: [
        { name: "default", altitudeMax: 20000, altitudeMin: -50 },
        { name: "lower", altitudeMax: -50, altitudeMin: -5000 }
    ],

    mapStyles: [
        {
            name: "Official",
            map: { default: OfficialDefault, lower: OfficialLower }
        }
    ]
} satisfies LoadedMap;
