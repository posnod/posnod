'use client';

import Link from 'next/link';
import { Layout } from "@/components/layouts/Layout";
import Navbar from '@/components/layouts/header/parts/center/Navbar';
import PosnodIcon from '@/components/layouts/header/parts/left/LogoPosnod'
import ButtonUser from '@/components/layouts/header/parts/right/HeadRightAuth'

export default function HeaderTemplate({ size = "small" }) {
  return (
    <header className="w-full bg-transparent relative z-40">
      <Layout size={size}>
        <div className="header-row">

          <div className="header-left">
            <PosnodIcon/>
          </div>

          <div className="header-right">
            <ButtonUser/>
          </div>
          
        </div>
      </Layout>
    </header>
  );
}