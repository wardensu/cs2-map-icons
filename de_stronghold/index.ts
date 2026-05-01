import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_stronghold",
    displayName: "Stronghold",

    pos_x: -2786.798,
    pos_y: 2598.281,
    scale: 2.9476247,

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
