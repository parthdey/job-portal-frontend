import { Divider } from "@mantine/core";
import SearchBar from "../Components/FindTalent/SearchBar";
import Talents from "../Components/FindTalent/Talents";

const FindTalentsPage = () => {
    return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['Poppins']">
        <SearchBar/>
        <Divider size="xs" mx="md"/>
        <Talents/>
    </div>
  );
};
export default FindTalentsPage;