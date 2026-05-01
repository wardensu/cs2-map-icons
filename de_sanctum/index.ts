import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_sanctum",
    displayName: "Sanctum",

    pos_x: -1692.2153,
    pos_y: 654.57465,
    scale: 3.4071784,

    verticalSections: [
        { name: "default", altitudeMax: 16384, altitudeMin: -16384 }
    ],

    mapStyles: [
        {
            name: "Official",
            map: { default: OfficialDefault }
        }
    ]
} satisfies LoadedMap;
