import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "cs_alpine",
    displayName: "Alpine",

    pos_x: -2107.1584,
    pos_y: 4687.119,
    scale: 6.5296063,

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
