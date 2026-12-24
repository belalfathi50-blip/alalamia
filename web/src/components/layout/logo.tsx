import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/logo.png";
import { site } from "@/data/site";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${site.name}: الصفحة الرئيسية`} className="block shrink-0">
      <Image src={logo} alt="" sizes="150px" quality={88} loading="eager" className="h-[50px] w-[133px] rounded-[3px] sm:h-[54px] sm:w-[143px]" />
    </Link>
  );
}
