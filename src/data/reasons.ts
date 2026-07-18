import type { IconType } from "react-icons";
import {
  HiOutlineHome,
  HiOutlineBriefcase,
  HiOutlineBuildingOffice2,
  HiOutlineAcademicCap,
  HiOutlineArrowsPointingIn,
} from "react-icons/hi2";

export type Reason = {
  id: string;
  title: string;
  copy: string;
  Icon: IconType;
};

export const reasons: Reason[] = [
  {
    id: "renovate",
    title: "Renovate your home",
    copy: "Fund the extension, the rebuild, the second storey — at mortgage rates rather than renovation-loan rates.",
    Icon: HiOutlineHome,
  },
  {
    id: "business",
    title: "Grow your business",
    copy: "Deploy capital into your own venture without surrendering equity or chasing a working-capital facility.",
    Icon: HiOutlineBriefcase,
  },
  {
    id: "invest",
    title: "Invest beyond property",
    copy: "Release capital for opportunities elsewhere while your home continues to appreciate in your name.",
    Icon: HiOutlineBuildingOffice2,
  },
  {
    id: "education",
    title: "Fund education",
    copy: "Spread the cost of education over a longer period, reducing the financial strain of large upfront expenses.",
    Icon: HiOutlineAcademicCap,
  },
  {
    id: "consolidate",
    title: "Consolidate higher-interest debt",
    copy: "Replace revolving credit at 20%+ with secured borrowing measured in low single digits.",
    Icon: HiOutlineArrowsPointingIn,
  },
];
