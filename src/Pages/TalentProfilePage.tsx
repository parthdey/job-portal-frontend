import { Button, Divider } from "@mantine/core";
import { IconArrowNarrowLeft } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import Profile from "../Components/TalentProfile/Profile";
// You can remove this import since you're not using it
// import { profile } from "../Data/TalentData";
import RecommendTalent from "../Components/TalentProfile/RecommendTalent";

const TalentProfilePage = () => {
    return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['Poppins'] p-4">
        <Link className="my-4 inline-block " to="/find-talent">
          <Button leftSection={<IconArrowNarrowLeft size={20}/>} color="brightSun.4" variant="light">
            Back
          </Button>
        </Link>
        <div className="flex gap-5">
          <Profile />
          <RecommendTalent  />
        </div>
    </div>
  )
}
export default TalentProfilePage;