import SearchOffIcon from "@mui/icons-material/SearchOff";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import ScienceIcon from "@mui/icons-material/Science";

export default function(title){

const t=title.toLowerCase();

if(t.includes("gap"))
return <SearchOffIcon color="warning"/>;

if(t.includes("challenge"))
return <WarningAmberIcon color="warning"/>;

if(t.includes("future"))
return <RocketLaunchIcon color="secondary"/>;

if(t.includes("recommend"))
return <LightbulbIcon color="success"/>;

return <ScienceIcon color="primary"/>;

}