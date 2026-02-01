import { Avatar, Button, Divider, Tabs } from "@mantine/core";
import { IconBriefcase, IconMapPin } from "@tabler/icons-react";
import AboutComp from "./AboutComp";
import CompanyJobs from "./CompanyJobs";
import CompanyEmployees from "./CompanyEmployees";

const Company = () => {
  return (
    <div className="w-3/4">
      <div className="relative">
        <img className="rounded-t-2xl" src="/Profile/banner.jpg" alt="" />
        <img
          className="rounded-3xl w-36 h-36 -bottom-1/3 absolute left-3 border-mine-shaft-950 border-8 bg-mine-shaft-950 left-5 p-2"
          src="/Icons/Google.png"
          alt=""
        />
      </div>
      <div className="px-3 mt-20">
        <div className="text-3xl font-semibold flex justify-between">
          Google
          <Avatar.Group>
            <Avatar src="avatar.png" />
            <Avatar src="avatar2.png" />
            <Avatar src="avatar1.png" />
            <Avatar>+10k</Avatar>
          </Avatar.Group>
        </div>
        <div className="flex gap-1 text-lg text-mine-shaft-300 item-center ">
          <IconMapPin className="h-5 w-5" stroke={1.5} /> Mountain View, CA
        </div>
        <Divider mx="xs" my="xl" />
        <div>
          <Tabs variant="outline" radius="lg" defaultValue="About">
            <Tabs.List className="font-semibold mb-5 [&_button]:!text-lg [&_button[data-active='true']]:text-bright-sun-400">
              <Tabs.Tab value="About">About</Tabs.Tab>
              <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
              <Tabs.Tab value="employees">Employees</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="About"><AboutComp/></Tabs.Panel>
            <Tabs.Panel value="jobs"><CompanyJobs/></Tabs.Panel>
            <Tabs.Panel value="employees"><CompanyEmployees/></Tabs.Panel>
          </Tabs>
        </div>
      </div>
    </div>
  );
};
export default Company;
