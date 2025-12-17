import WeeMaker from './components/weeMaker';
export default function Home() {

  return (
    <>
      {/* <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-t from-violet-300 to-violet-100"> */}
      <div className="flex h-full md:h-screen w-full md:w-screen items-center justify-center bg-slate-500 flex-col">
        <WeeMaker />
      </div>
    </>

  );
}
