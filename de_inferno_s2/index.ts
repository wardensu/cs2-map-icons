import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_inferno_s2",
    displayName: "Inferno S 2",

    pos_x: -2087,
    pos_y: 3870,
    scale: 4.9,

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
