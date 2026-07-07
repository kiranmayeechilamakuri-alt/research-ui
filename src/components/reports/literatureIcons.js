import PushPinIcon from "@mui/icons-material/PushPin";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import BalanceIcon from "@mui/icons-material/Balance";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArticleIcon from "@mui/icons-material/Article";

export default function(title){

const t=title.toLowerCase();

if(t.includes("introduction"))
return <PushPinIcon color="primary"/>;

if(t.includes("paper"))
return <MenuBookIcon color="primary"/>;

if(t.includes("comparative"))
return <BalanceIcon color="primary"/>;

if(t.includes("trend"))
return <TrendingUpIcon color="success"/>;

if(t.includes("challenge"))
return <WarningAmberIcon color="warning"/>;

if(t.includes("future"))
return <RocketLaunchIcon color="secondary"/>;

if(t.includes("conclusion"))
return <CheckCircleIcon color="success"/>;

return <ArticleIcon color="primary"/>;

}