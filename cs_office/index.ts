import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "cs_office",
    displayName: "Office",

    pos_x: -1838,
    pos_y: 1858,
    scale: 4.1,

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
