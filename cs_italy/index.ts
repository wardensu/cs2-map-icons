import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "cs_italy",
    displayName: "Italy",

    pos_x: -2647,
    pos_y: 2592,
    scale: 4.6,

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
