import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_dust",
    displayName: "Dust",

    pos_x: -2850,
    pos_y: 4073,
    scale: 6,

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
