"use client";

import { usePathname } from 'next/navigation';
import Box from '@mui/material/Box';
import Image from 'next/image';
import Link from 'next/link';
import Logo from "/public/logo-reisys.png";
import styles from "./page.module.css";

export default function NavBar() {
    const pathname = usePathname(); // Get the current path

    // Define the conditional style based on the path
    const navBarStyle = pathname === '/' ? {
        position: 'absolute',
        top: 0,
        left: '5%',
        zIndex: 10,
    } : {};

    return (
        <Box className={styles.navBar} sx={navBarStyle}>
            <Box>
                <Link href='/'>
                    <Image src={Logo} width={150} height={50} alt="logo" />
                </Link>
            </Box>
            <ul className={styles.tablist}>
                <li><Link href="/">About Us</Link></li>
                <li><Link href="/ourMachines">Our Machines</Link></li>
                <li><Link href="/products">Products</Link></li>
                <li><Link href="/costCalculator">Cost Calculator</Link></li>
                <li><Link href="/articles">Articles</Link></li>
                <li><Link href="/contactUs">Contact Us</Link></li>
            </ul>
        </Box>
    )
}