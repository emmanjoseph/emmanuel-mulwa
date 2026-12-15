import React from 'react'
import Hero from "@/components/sections/hero";
import TopBar from "@/components/top-bar";
import Engineer from "@/components/sections/engineer";
import AboutStudio from "@/components/about-studio";
import Work from "@/components/sections/work";
import Experience from "@/components/sections/expertise";
import Tools from "@/components/sections/tools";
import Cta from "@/components/sections/cta";
import Stats from "@/components/sections/stats";
import DarkBackdrop from "@/components/dark-backdrop";
import Footer from "@/components/footer";

const Page = () => {
    return (
        <div>
            <TopBar/>
            <Hero />
            <AboutStudio/>
            <Engineer />
            <Work />
            <Experience />
            <Tools/>
            <DarkBackdrop>
                <Stats />
                <Cta />
                <Footer />
            </DarkBackdrop>
        </div>
    )
}
export default Page
