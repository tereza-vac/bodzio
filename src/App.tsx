import { useCallback, useState } from 'react'
import { FinePrint } from './components/FinePrint'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MinistryGame } from './components/MinistryGame'
import { RecordPlayer } from './components/RecordPlayer'
import { Road } from './components/Road'

export default function App() {
  const [pauseMusic, setPauseMusic] = useState(0)
  const [pauseCinema, setPauseCinema] = useState(0)

  const handleCinemaStart = useCallback(() => {
    setPauseMusic((value) => value + 1)
  }, [])

  const handlePlaybackStart = useCallback(() => {
    setPauseCinema((value) => value + 1)
  }, [])

  return (
    <>
      <a className="skip-link" href="#record">
        Skip to the collection
      </a>
      <Header />
      <main>
        <Hero />
        <RecordPlayer pauseSignal={pauseMusic} onPlaybackStart={handlePlaybackStart} />
        <MinistryGame />
        <Road onCinemaStart={handleCinemaStart} pauseSignal={pauseCinema} />
        <FinePrint />
      </main>
      <Footer />
    </>
  )
}
