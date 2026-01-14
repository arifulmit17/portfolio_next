import React from 'react';
import logo from "../../../public/ah.png"
import { GiHamburgerMenu } from "react-icons/gi";
import Link from 'next/link';
import Download from './Download';
import Image from 'next/image';
import { Button } from '../../../@/components/ui/button';
const Navbar = () => {

   
    return (


<div className="flex justify-between items-center border border-red-500">
  
    <Image width={40} height={40} className='object-contain' src={logo} alt='logo'></Image>
    
    <ul className='flex items-center gap-4'>
      <li><Link href="/">Home</Link></li>
    <li><a href="#about">About</a></li>
    <li><a href="#skill">Skills</a></li>
    <li><a href="#education">Education</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contacts">Contact</a></li>
    </ul>
    <ul className='flex items-center gap-4'>
      <li><Link href="/">Home</Link></li>
    
    </ul>
    
  
</div>
    );
};

export default Navbar;