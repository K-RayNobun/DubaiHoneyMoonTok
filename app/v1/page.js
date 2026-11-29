'use client'
import { ExperienceProvider } from '@/components/ExperienceContext'
import SableFine from '@/components/SableFine'
import Hud from '@/components/Hud'
import RailActions from '@/components/RailActions'
import HeroScreen from '@/components/screens/HeroScreen'
import StayScreen from '@/components/screens/StayScreen'
import ServicesScreen from '@/components/screens/ServicesScreen'
import GalleryScreen from '@/components/screens/GalleryScreen'
import RoadmapScreen from '@/components/screens/RoadmapScreen'
import TransitionScreen from '@/components/screens/TransitionScreen'
import ReviewScreen from '@/components/screens/ReviewScreen'

export default function Page() {
  return (
    <ExperienceProvider>
      <SableFine />
      <Hud />
      <div id="scroller">
        <HeroScreen />
        <StayScreen />
        <ServicesScreen />
        <GalleryScreen />
        <RoadmapScreen />
        <TransitionScreen />
        <ReviewScreen />
      </div>
      <RailActions />
    </ExperienceProvider>
  )
}
