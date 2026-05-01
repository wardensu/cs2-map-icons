import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "ar_shoots_night",
    displayName: "Shoots Night",

    pos_x: -1368,
    pos_y: 1952,
    scale: 2.6875,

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
