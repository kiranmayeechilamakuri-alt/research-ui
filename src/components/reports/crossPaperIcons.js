import ArticleIcon from "@mui/icons-material/Article";
import HandshakeIcon from "@mui/icons-material/Handshake";
import BalanceIcon from "@mui/icons-material/Balance";
import PsychologyIcon from "@mui/icons-material/Psychology";
import StorageIcon from "@mui/icons-material/Storage";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

export default function(title){

const t=title.toLowerCase();

if(t.includes("overview"))
return <ArticleIcon color="primary"/>;

if(t.includes("agreement"))
return <HandshakeIcon color="success"/>;

if(t.includes("disagreement"))
return <BalanceIcon color="warning"/>;

if(t.includes("method"))
return <PsychologyIcon color="secondary"/>;

if(t.includes("dataset"))
return <StorageIcon color="primary"/>;

if(t.includes("performance"))
return <TrendingUpIcon color="success"/>;

if(t.includes("future"))
return <RocketLaunchIcon color="secondary"/>;

return <ArticleIcon color="primary"/>;

}