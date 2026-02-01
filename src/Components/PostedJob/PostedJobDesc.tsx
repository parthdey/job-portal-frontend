import { Badge, Tabs } from "@mantine/core";
import Job from "../JobDesc/Job";
import { talents } from "../../Data/TalentData";
import TalentCard from "../FindTalent/TalentCard";

const PostedJobDesc = () => {
  return (
    <div className="mt-5 w-3/4 px-5">
      <div className="text-2xl font-semibold flex items-center">
        Software Engineer{" "}
        <Badge variant="light" ml="sm" color="brightSun.4" size="sm">
          Badge
        </Badge>
      </div>
      <div className="font-medium text-mine-shaft-300 mb-5">
        New York , United States
      </div>
      <div>
        <Tabs variant="outline" radius="lg" defaultValue="overview">
          <Tabs.List className="font-semibold mb-5 [&_button]:!text-lg [&_button[data-active='true']]:text-bright-sun-400">
            <Tabs.Tab value="overview">overview</Tabs.Tab>
            <Tabs.Tab value="Applicants">Applicants</Tabs.Tab>
            <Tabs.Tab value="Invited">Invited</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="overview" className="[&>div]:w-full">
            <Job edit />
          </Tabs.Panel>
          <Tabs.Panel value="Applicants">
            <div className="mt-10 flex flex-wrap gap-10 gap-5 justify-around">
              {talents.map(
                (talent: any, index: any) =>
                  index < 6 && <TalentCard key={index} {...talent} posted />
              )}
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="Invited">
            <div className="mt-10 flex flex-wrap gap-10 gap-5 justify-around">
              {talents.map(
                (talent: any, index: any) =>
                  index < 6 && <TalentCard key={index} {...talent} invited />
              )}
            </div>
          </Tabs.Panel>
        </Tabs>
      </div>
    </div>
  );
};
export default PostedJobDesc;
