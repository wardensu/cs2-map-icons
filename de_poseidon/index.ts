import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_poseidon",
    displayName: "Poseidon",

    pos_x: -1046.3943,
    pos_y: 1166.3942,
    scale: 3.0124886,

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
