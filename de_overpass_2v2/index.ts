import { LoadedMap } from "..";
import OfficialDefault from "./radar_default.png";

export default {
    mapName: "de_overpass_2v2",
    displayName: "Overpass  2v2",

    pos_x: -4831,
    pos_y: 1781,
    scale: 5.2,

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
