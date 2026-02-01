import { IconCalendarWeek, IconHeart, IconMapPin } from "@tabler/icons-react";
import { Avatar, Button, Divider, Modal, Text } from "@mantine/core";
import { Link } from "react-router-dom";
import { useDisclosure } from "@mantine/hooks";
import { DateInput, DateValue, TimeInput } from "@mantine/dates";
import { useRef, useState } from "react";

const TalentCard = (props: any) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [value, setValue] = useState<DateValue>(null);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="bg-mine-shaft-900 p-4 w-96 flex flex-col gap-3 rounded-xl hover:shadow-[0_0_5px_1px_yellow] !bright-sun-400">
      <div className="flex justify-between ">
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-mine-shaft-800 rounded-full m-2">
            <Avatar size="lg" src={`/${props.image}.png`} alt="" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-semibold text-lg">{props.name}</div>
            <div className="text-sm text-mine-shaft-300">
              {props.role} &bull; {props.company}
            </div>
          </div>
        </div>
        <IconHeart className="text-mine-shaft-300 cursor-pointer" />
      </div>
      <div className="flex gap-2">
        {props.topSkills?.map((skill: any, index: any) => (
          <div
            key={index}
            className="p-2 py-1 bg-mine-shaft-800 text-bright-sun-400 rounded-lg text-xs"
          >
            {skill}
          </div>
        ))}
      </div>
      <div>
        <Text
          className="!text-xs text-justify !text-mine-shaft-300"
          lineClamp={3}
        >
          {props.about}
        </Text>
      </div>
      <Divider size="xs" color="grey" />
      {props.invited ? (
        <div className="flex gap-1 text-mine-shaft-200 text-sm items-center">
          <IconCalendarWeek stroke={1.5} />
          Interview: August 27, 2025 10:00 AM
        </div>
      ) : (
        <div className="flex justify-between">
          <div className="font-semibold text-mine-shaft-200">
            {props.expectedCtc}
          </div>
          <div className="flex gap-1 text-xs text-mine-shaft-400 item-center ">
            <IconMapPin className="h-5 w-5" stroke={1.5} /> {props.location}
          </div>
        </div>
      )}
      <Divider size="xs" color="grey" />
      <div className="flex [&>*]:w-1/2 [&>*]:p-1">
      {
        !props.invited &&<>  
        <Link to="/talent-profile">
          <Button color="brightSun.4" variant="outline" fullWidth>
            Profile
          </Button>
        </Link>
        <div>
          {props.posted ? (
            <Button
              onClick={open}
              rightSection={<IconCalendarWeek className="w-5 h-5 " />}
              color="brightSun.4"
              variant="light"
              fullWidth
            >
              {" "}
              Schedule{" "}
            </Button>
          ) : (
            <Button color="brightSun.4" variant="light" fullWidth>
              {" "}
              Message{" "}
            </Button>
          )}
        </div>
        </>
      }
      {
        props.invited && <>
        <div>
          <Button color="brightSun.4" variant="outline" fullWidth>
            Accept
          </Button>
        </div>
        <div>
          <Button color="brightSun.4" variant="light" fullWidth>
            Reject
          </Button>
        </div>
        </>
      }
      </div>
      <Modal
        opened={opened}
        onClose={close}
        title="Schedule Interview"
        centered
      >
        <div className="flex flex-col gap-4">
          <DateInput
            value={value}
            minDate={new Date()}
            onChange={setValue}
            label="Date"
            placeholder="Enter Date"
          />
          <TimeInput
            label="Time"
            ref={ref}
            onClick={() => ref.current?.showPicker()}
          />
          <Button color="brightSun.4" variant="light" fullWidth>
            {" "}
            Schedule{" "}
          </Button>
        </div>
      </Modal>
    </div>
  );
};
export default TalentCard;
