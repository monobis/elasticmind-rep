"use client";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";

export function FooterClient() {
  const router = useRouter();

  return (
    <div className={styles.containerImg} onClick={() => router.push("/")}>
      <Image src={LogoHeaderWhite} alt="Logo" priority width={130} />
    </div>
  );
}
