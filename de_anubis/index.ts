import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_anubis",
    displayName: "Anubis",

    pos_x: -2796,
    pos_y: 3328,
    scale: 5.22,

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
