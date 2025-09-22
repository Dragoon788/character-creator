import WeeMaker from './components/weeMaker';
import MouseMove from './components/trackMouse'

export default function Home() {

  return (
    <>
      {/* <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-t from-violet-300 to-violet-100"> */}
      <div className="flex h-screen w-screen items-center justify-center bg-[url(/bg-image2.png)] bg-cover">
        <WeeMaker />
      </ div>
    </>

  );
}
