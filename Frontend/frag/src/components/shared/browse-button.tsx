import { Button } from "../ui/button";

interface BrowseButtonProps {
  buttonName: string;
}

export const BrowseButton = ({ buttonName }: BrowseButtonProps) => {
  return (
    <Button className="bg-[#050C43] text-white hover:bg-blue-700 transition-colors p-6 rounded-sm">
      <p className="text-xl">{buttonName}</p>
    </Button>
  );
};
