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
  note: string;
  Icon: IconType;
};

export const reasons: Reason[] = [
  {
    id: "renovate",
    title: "Renovate your home",
    copy: "Fund the extension, the rebuild, the second storey — at mortgage rates rather than renovation-loan rates.",
    note: "Typically well below an unsecured renovation loan",
    Icon: HiOutlineHome,
  },
  {
    id: "business",
    title: "Grow your business",
    copy: "Deploy patient capital into your own venture without surrendering equity or chasing a working-capital facility.",
    note: "Secured against property, not against your company",
    Icon: HiOutlineBriefcase,
  },
  {
    id: "invest",
    title: "Invest beyond property",
    copy: "Release capital for opportunities elsewhere while your home continues to appreciate in your name.",
    note: "Cannot fund another SG residential purchase",
    Icon: HiOutlineBuildingOffice2,
  },
  {
    id: "education",
    title: "Fund education",
    copy: "Cover university abroad on a long tenure, so a four-year commitment doesn't compress into four years of strain.",
    note: "Tenures to match a multi-year commitment",
    Icon: HiOutlineAcademicCap,
  },
  {
    id: "consolidate",
    title: "Consolidate higher-interest debt",
    copy: "Replace revolving credit at 20%+ with secured borrowing measured in low single digits.",
    note: "One obligation, one rate, one date",
    Icon: HiOutlineArrowsPointingIn,
  },
];
