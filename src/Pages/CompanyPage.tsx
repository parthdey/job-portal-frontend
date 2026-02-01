import { Button } from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";
import { IconArrowNarrowLeft } from "@tabler/icons-react";
import Company from "../Components/CompanyProfile/Company";
import SimilarCompanies from "../Components/CompanyProfile/SimilarCompanies";

const CompanyPage = () => {
  const nagivate = useNavigate();
  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['Poppins'] p-4">
      <Button
        my="md"
        onClick={() => nagivate(-1)}
        leftSection={<IconArrowNarrowLeft size={20} />}
        color="brightSun.4"
        variant="light"
      >
        Back
      </Button>
      <div className="flex gap-5 justify-between">
        <Company />
        <SimilarCompanies />
      </div>
    </div>
  );
};
export default CompanyPage;
